/**
 * PREDICTIVE SEQUENCING ENGINE
 * Generates dynamic skincare routines based on predictions and user data
 */

import { SkinState } from './phaseDermatologyMatrix';
import { IngredientProfile, INGREDIENT_LIBRARY, getTopIngredients, suggestRoutineSeparation } from './ingredientPhaseMappingEngine';
import { MLPrediction } from './mlModelService';

export interface RoutineStep {
  stepNumber: number;
  category: 'cleanser' | 'treatment' | 'moisturizer' | 'sunscreen';
  productName?: string;
  ingredients: string[];
  activeIngredients: string[];
  concentration?: Record<string, number>;
  frequency: 'daily' | 'every_other_day' | '2-3x_week' | '1x_week' | 'as_needed';
  timeOfDay: 'AM' | 'PM' | 'both';
  notes?: string;
}

export interface DynamicRoutine {
  userId: string;
  date: Date;
  cycleDay: number;
  phase: 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';

  // Morning routine
  morningRoutine: RoutineStep[];
  morningIntensity: 'minimal' | 'moderate' | 'maximum';

  // Evening routine
  eveningRoutine: RoutineStep[];
  eveningIntensity: 'minimal' | 'moderate' | 'maximum';

  // Metadata
  warnings: string[];
  phaseGuidance: string;
  adjustmentReason: string;
  confidenceScore: number;

  // Next 7 days preview
  upcomingChanges?: Array<{
    date: Date;
    change: string;
    reason: string;
  }>;
}

export interface RoutineGenerationInput {
  userId: string;
  currentDate: Date;
  cycleDay: number;
  phase: 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';

  // Predicted skin state
  prediction: MLPrediction;

  // User's current products
  availableProducts: Array<{
    name: string;
    category: 'cleanser' | 'treatment' | 'moisturizer' | 'sunscreen';
    ingredients: string[];
    concentration?: Record<string, number>;
  }>;

  // User preferences
  preferences?: {
    avoidIngredients?: string[];
    preferGentle?: boolean;
    maxStepsAM?: number;
    maxStepsPM?: number;
  };

  // Tolerance data
  toleranceLevel?: 'sensitive' | 'normal' | 'resilient';

  // Historical reactions
  previousIrritations?: string[];
}

/**
 * Main routine generation function
 */
export function generateDynamicRoutine(input: RoutineGenerationInput): DynamicRoutine {
  const { prediction, phase, cycleDay, availableProducts, preferences, toleranceLevel } = input;

  // 1. Determine intensity based on phase and skin state
  const intensity = determineRoutineIntensity(phase, prediction.predictedSkinState, toleranceLevel);

  // 2. Select optimal ingredients for this phase
  const recommendedIngredients = getTopIngredients(
    phase,
    prediction.predictedSkinState,
    8,
    {
      avoidExfoliants: prediction.predictedSkinState.sensitivity > 7,
      preferGentle: preferences?.preferGentle || toleranceLevel === 'sensitive',
      focusOnHydration: prediction.predictedSkinState.dryness > 7
    }
  );

  // 3. Match user's products to recommendations
  const selectedProducts = matchProductsToRecommendations(
    availableProducts,
    recommendedIngredients.map(r => r.ingredient.name),
    preferences?.avoidIngredients || []
  );

  // 4. Separate into AM/PM routines
  const { morning, evening } = createAMPMRoutines(
    selectedProducts,
    intensity,
    prediction.predictedSkinState
  );

  // 5. Apply frequency adjustments based on phase
  const morningRoutine = applyFrequencyAdjustments(morning, phase, 'AM', intensity);
  const eveningRoutine = applyFrequencyAdjustments(evening, phase, 'PM', intensity);

  // 6. Generate warnings
  const warnings = generateRoutineWarnings(
    morningRoutine,
    eveningRoutine,
    prediction,
    input.previousIrritations
  );

  // 7. Generate phase guidance
  const phaseGuidance = generatePhaseGuidance(phase, prediction.predictedSkinState);

  // 8. Generate adjustment reason
  const adjustmentReason = generateAdjustmentReason(phase, intensity, prediction);

  // 9. Predict upcoming changes
  const upcomingChanges = predictUpcomingChanges(cycleDay, phase, prediction);

  return {
    userId: input.userId,
    date: input.currentDate,
    cycleDay,
    phase,
    morningRoutine,
    morningIntensity: intensity,
    eveningRoutine,
    eveningIntensity: intensity,
    warnings,
    phaseGuidance,
    adjustmentReason,
    confidenceScore: prediction.confidence,
    upcomingChanges
  };
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function determineRoutineIntensity(
  phase: string,
  skinState: SkinState,
  toleranceLevel?: 'sensitive' | 'normal' | 'resilient'
): 'minimal' | 'moderate' | 'maximum' {
  // Menstrual = always minimal
  if (phase === 'menstrual') return 'minimal';

  // High sensitivity = minimal
  if (skinState.sensitivity > 7) return 'minimal';

  // High inflammation = minimal
  if (skinState.inflammation > 7) return 'minimal';

  // Follicular with good tolerance = maximum
  if (phase === 'follicular' && toleranceLevel === 'resilient' && skinState.sensitivity < 5) {
    return 'maximum';
  }

  // Follicular with normal tolerance = maximum
  if (phase === 'follicular' && skinState.sensitivity < 6) {
    return 'maximum';
  }

  // Ovulatory = moderate to maximum
  if (phase === 'ovulatory' && skinState.sensitivity < 6) {
    return 'moderate';
  }

  // Luteal = moderate
  if (phase === 'luteal' && skinState.sensitivity < 6) {
    return 'moderate';
  }

  return 'moderate';
}

function matchProductsToRecommendations(
  availableProducts: Array<{ name: string; category: string; ingredients: string[] }>,
  recommendedIngredients: string[],
  avoidIngredients: string[]
): Array<{ name: string; category: string; ingredients: string[]; matchScore: number }> {
  const matched = availableProducts.map(product => {
    // Check if product contains avoided ingredients
    const hasAvoided = product.ingredients.some(ing =>
      avoidIngredients.some(avoid => ing.toLowerCase().includes(avoid.toLowerCase()))
    );

    if (hasAvoided) return null;

    // Calculate match score
    let matchScore = 0;
    product.ingredients.forEach(ingredient => {
      if (recommendedIngredients.includes(ingredient)) {
        matchScore += 10;
      }
    });

    return { ...product, matchScore };
  }).filter(p => p !== null) as Array<{ name: string; category: string; ingredients: string[]; matchScore: number }>;

  // Sort by match score
  return matched.sort((a, b) => b.matchScore - a.matchScore);
}

function createAMPMRoutines(
  products: Array<{ name: string; category: string; ingredients: string[]; matchScore: number }>,
  intensity: string,
  skinState: SkinState
): { morning: RoutineStep[]; evening: RoutineStep[] } {
  const morning: RoutineStep[] = [];
  const evening: RoutineStep[] = [];

  // Extract all ingredients
  const allIngredients = products.flatMap(p => p.ingredients);

  // Separate by time of day using ingredient rules
  const separation = suggestRoutineSeparation(allIngredients);

  // Build morning routine: Cleanser → Treatment → Moisturizer → SPF
  let stepNumber = 1;

  // Morning cleanser
  const morningCleanser = products.find(p => p.category === 'cleanser');
  if (morningCleanser) {
    morning.push({
      stepNumber: stepNumber++,
      category: 'cleanser',
      productName: morningCleanser.name,
      ingredients: morningCleanser.ingredients,
      activeIngredients: [],
      frequency: 'daily',
      timeOfDay: 'AM',
      notes: 'Start with clean skin'
    });
  }

  // Morning treatments (Vitamin C, Niacinamide, etc.)
  const morningTreatments = products.filter(p =>
    p.category === 'treatment' &&
    p.ingredients.some(ing => separation.morning.includes(ing))
  );

  morningTreatments.forEach(treatment => {
    morning.push({
      stepNumber: stepNumber++,
      category: 'treatment',
      productName: treatment.name,
      ingredients: treatment.ingredients,
      activeIngredients: treatment.ingredients.filter(ing => separation.morning.includes(ing)),
      frequency: 'daily',
      timeOfDay: 'AM'
    });
  });

  // Morning moisturizer
  const morningMoisturizer = products.find(p => p.category === 'moisturizer');
  if (morningMoisturizer) {
    morning.push({
      stepNumber: stepNumber++,
      category: 'moisturizer',
      productName: morningMoisturizer.name,
      ingredients: morningMoisturizer.ingredients,
      activeIngredients: [],
      frequency: 'daily',
      timeOfDay: 'AM',
      notes: skinState.dryness > 7 ? 'Layer extra moisture if needed' : undefined
    });
  }

  // Sunscreen (always last in AM)
  const sunscreen = products.find(p => p.category === 'sunscreen');
  if (sunscreen) {
    morning.push({
      stepNumber: stepNumber++,
      category: 'sunscreen',
      productName: sunscreen.name,
      ingredients: sunscreen.ingredients,
      activeIngredients: [],
      frequency: 'daily',
      timeOfDay: 'AM',
      notes: 'SPF 30+ required daily'
    });
  }

  // Build evening routine
  stepNumber = 1;

  // Evening cleanser
  const eveningCleanser = products.find(p => p.category === 'cleanser');
  if (eveningCleanser) {
    evening.push({
      stepNumber: stepNumber++,
      category: 'cleanser',
      productName: eveningCleanser.name,
      ingredients: eveningCleanser.ingredients,
      activeIngredients: [],
      frequency: 'daily',
      timeOfDay: 'PM',
      notes: 'Remove sunscreen and impurities'
    });
  }

  // Evening treatments (Retinoids, AHAs, BHAs, etc.)
  const eveningTreatments = products.filter(p =>
    p.category === 'treatment' &&
    p.ingredients.some(ing => separation.evening.includes(ing))
  );

  eveningTreatments.forEach(treatment => {
    const activeIngs = treatment.ingredients.filter(ing => separation.evening.includes(ing));
    evening.push({
      stepNumber: stepNumber++,
      category: 'treatment',
      productName: treatment.name,
      ingredients: treatment.ingredients,
      activeIngredients: activeIngs,
      frequency: intensity === 'maximum' ? 'every_other_day' : '2-3x_week',
      timeOfDay: 'PM',
      notes: activeIngs.some(ing => ing.toLowerCase().includes('retinol'))
        ? 'Follow with moisturizer to reduce irritation'
        : undefined
    });
  });

  // Evening moisturizer
  const eveningMoisturizer = products.find(p => p.category === 'moisturizer');
  if (eveningMoisturizer) {
    evening.push({
      stepNumber: stepNumber++,
      category: 'moisturizer',
      productName: eveningMoisturizer.name,
      ingredients: eveningMoisturizer.ingredients,
      activeIngredients: [],
      frequency: 'daily',
      timeOfDay: 'PM',
      notes: intensity === 'minimal' ? 'Extra hydration during sensitive phase' : undefined
    });
  }

  return { morning, evening };
}

function applyFrequencyAdjustments(
  routine: RoutineStep[],
  phase: string,
  timeOfDay: 'AM' | 'PM',
  intensity: 'minimal' | 'moderate' | 'maximum'
): RoutineStep[] {
  return routine.map(step => {
    // Only adjust treatment steps with actives
    if (step.category !== 'treatment' || step.activeIngredients.length === 0) {
      return step;
    }

    const hasRetinoid = step.activeIngredients.some(ing =>
      ing.toLowerCase().includes('retinol') || ing.toLowerCase().includes('tretinoin')
    );

    const hasAHA = step.activeIngredients.some(ing =>
      ing.toLowerCase().includes('glycolic') || ing.toLowerCase().includes('lactic')
    );

    const hasBHA = step.activeIngredients.some(ing =>
      ing.toLowerCase().includes('salicylic')
    );

    // Apply phase-specific rules
    if (phase === 'menstrual') {
      if (hasRetinoid) return { ...step, frequency: '1x_week', notes: 'Pause if irritated' };
      if (hasAHA) return { ...step, frequency: '1x_week', notes: 'Reduce to prevent sensitivity' };
      if (hasBHA) return { ...step, frequency: '1x_week' };
    }

    if (phase === 'follicular' && intensity === 'maximum') {
      if (hasRetinoid) return { ...step, frequency: 'every_other_day', notes: 'Maximize results during strong phase' };
      if (hasAHA) return { ...step, frequency: '2-3x_week' };
      if (hasBHA) return { ...step, frequency: 'every_other_day' };
    }

    if (phase === 'luteal') {
      if (hasBHA) return { ...step, frequency: 'every_other_day', notes: 'Control oil during this phase' };
    }

    return step;
  });
}

function generateRoutineWarnings(
  morning: RoutineStep[],
  evening: RoutineStep[],
  prediction: MLPrediction,
  previousIrritations?: string[]
): string[] {
  const warnings: string[] = [];

  // Add prediction warnings
  warnings.push(...prediction.warnings);

  // Check for over-exfoliation
  const allActives = [...morning, ...evening].flatMap(s => s.activeIngredients);
  const exfoliants = allActives.filter(ing =>
    ing.toLowerCase().includes('acid') ||
    ing.toLowerCase().includes('retinol') ||
    ing.toLowerCase().includes('tretinoin')
  );

  if (exfoliants.length > 2) {
    warnings.push('⚠️ Multiple exfoliants detected - monitor for irritation and reduce if needed');
  }

  // Check for previously irritating ingredients
  if (previousIrritations && previousIrritations.length > 0) {
    const usingIrritants = allActives.filter(ing =>
      previousIrritations.some(prev => ing.toLowerCase().includes(prev.toLowerCase()))
    );

    if (usingIrritants.length > 0) {
      warnings.push(`⚠️ You've reacted to ${usingIrritants[0]} before - proceed with caution`);
    }
  }

  // Check for high sensitivity
  if (prediction.predictedSkinState.sensitivity > 7) {
    warnings.push('⚠️ High sensitivity predicted - consider pausing actives for 2-3 days');
  }

  return warnings;
}

function generatePhaseGuidance(phase: string, skinState: SkinState): string {
  if (phase === 'menstrual') {
    return 'Your skin is at its most sensitive. Focus on hydration and barrier repair. Skip intense actives.';
  }

  if (phase === 'follicular') {
    return 'Optimal phase for treatments! Your skin can handle retinoids, AHAs, and new products. Maximize results now.';
  }

  if (phase === 'ovulatory') {
    return 'Maintain your glow with antioxidants like Vitamin C. Your skin is radiant - focus on protection.';
  }

  return 'Oil production increases during luteal phase. Use BHAs to control breakouts and avoid heavy moisturizers.';
}

function generateAdjustmentReason(
  phase: string,
  intensity: 'minimal' | 'moderate' | 'maximum',
  prediction: MLPrediction
): string {
  const reasons: string[] = [];

  if (intensity === 'minimal') {
    if (phase === 'menstrual') {
      reasons.push('Menstrual phase sensitivity');
    }
    if (prediction.predictedSkinState.sensitivity > 7) {
      reasons.push('High sensitivity predicted');
    }
    if (prediction.predictedSkinState.inflammation > 7) {
      reasons.push('Inflammation risk detected');
    }
  }

  if (intensity === 'maximum') {
    reasons.push('Follicular phase strength - maximize actives');
  }

  if (prediction.predictedSkinState.breakoutRisk > 7) {
    reasons.push('Increased BHA frequency for breakout prevention');
  }

  if (prediction.predictedSkinState.dryness > 7) {
    reasons.push('Extra hydration due to predicted dryness');
  }

  return reasons.join(' • ') || 'Standard routine for current phase';
}

function predictUpcomingChanges(
  currentCycleDay: number,
  currentPhase: string,
  prediction: MLPrediction
): Array<{ date: Date; change: string; reason: string }> {
  const changes: Array<{ date: Date; change: string; reason: string }> = [];

  // Predict phase transitions
  if (currentPhase === 'menstrual' && currentCycleDay >= 4) {
    const transitionDate = new Date();
    transitionDate.setDate(transitionDate.getDate() + (6 - currentCycleDay));

    changes.push({
      date: transitionDate,
      change: 'Transition to Reset phase',
      reason: 'You can start using retinoids and AHAs again'
    });
  }

  if (currentPhase === 'follicular' && currentCycleDay >= 12) {
    const transitionDate = new Date();
    transitionDate.setDate(transitionDate.getDate() + (14 - currentCycleDay));

    changes.push({
      date: transitionDate,
      change: 'Peak radiance (Ovulatory phase)',
      reason: 'Your skin will be at its best - focus on antioxidants'
    });
  }

  if (currentPhase === 'luteal' && currentCycleDay >= 25) {
    const daysUntilPeriod = 28 - currentCycleDay + 1;
    const transitionDate = new Date();
    transitionDate.setDate(transitionDate.getDate() + daysUntilPeriod);

    changes.push({
      date: transitionDate,
      change: 'Period expected',
      reason: 'Prepare for sensitive skin - reduce actives beforehand'
    });
  }

  return changes;
}

/**
 * Adjust routine based on real-time user feedback
 */
export function adjustRoutineBasedOnFeedback(
  currentRoutine: DynamicRoutine,
  feedback: {
    experiencedIrritation?: boolean;
    experiencedDryness?: boolean;
    experiencedBreakout?: boolean;
    tooManySteps?: boolean;
  }
): DynamicRoutine {
  const adjusted = { ...currentRoutine };

  if (feedback.experiencedIrritation) {
    // Reduce frequency of actives
    adjusted.eveningRoutine = adjusted.eveningRoutine.map(step => {
      if (step.category === 'treatment' && step.activeIngredients.length > 0) {
        return {
          ...step,
          frequency: step.frequency === 'daily' ? 'every_other_day' :
                     step.frequency === 'every_other_day' ? '2-3x_week' :
                     '1x_week' as any,
          notes: 'Frequency reduced due to irritation'
        };
      }
      return step;
    });

    adjusted.warnings.push('Routine adjusted: Active frequency reduced due to irritation');
  }

  if (feedback.experiencedDryness) {
    // Add extra moisturizer step or increase hydration
    adjusted.warnings.push('Add an extra hydrating layer if dryness persists');
  }

  if (feedback.tooManySteps) {
    // Simplify routine - combine steps
    adjusted.warnings.push('Consider combining products or skipping optional treatments');
  }

  return adjusted;
}
