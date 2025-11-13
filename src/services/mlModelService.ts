/**
 * MACHINE LEARNING MODEL SERVICE
 * Predictive forecasting for skin conditions based on multi-layer inputs
 */

import { SkinState, PhasePattern, calculateHormoneLevels, predictSkinState } from './phaseDermatologyMatrix';

export interface MLModelInput {
  // Cycle data
  cycleDay: number;
  cycleLength: number;
  phase: 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';

  // Hormone estimates
  estrogen: number;
  progesterone: number;
  androgen: number;

  // Environmental factors
  humidity?: number;
  uvIndex?: number;
  temperature?: number;
  pollutionAqi?: number;

  // Recent product usage (last 7 days)
  recentIngredients: string[];
  recentConcentrations: Record<string, number>;

  // Historical patterns (user-specific)
  historicalDryness?: number;
  historicalOiliness?: number;
  historicalSensitivity?: number;
  historicalBreakouts?: number;

  // Lifestyle factors
  sleepQuality?: number; // 0-10
  stressLevel?: number; // 0-10
}

export interface MLPrediction {
  targetDate: Date;
  predictedSkinState: SkinState;
  confidence: number; // 0-100
  keyFactors: Array<{
    factor: string;
    impact: number; // -10 to +10
    explanation: string;
  }>;
  recommendations: string[];
  warnings: string[];
}

/**
 * Feature weights for the ML model
 * These are adjusted by the reinforcement learning loop
 */
export interface ModelWeights {
  // Base physiological weights
  hormoneWeight: number;
  phaseWeight: number;

  // Environmental weights
  humidityWeight: number;
  uvWeight: number;
  temperatureWeight: number;
  pollutionWeight: number;

  // Product history weights
  productHistoryWeight: number;
  ingredientCumulativeEffect: number;

  // Personal pattern weights
  historicalPatternWeight: number;

  // Lifestyle weights
  sleepWeight: number;
  stressWeight: number;

  // Adjustment factors (learned over time)
  personalAdjustments: Record<string, number>;
}

/**
 * Default model weights (before personalization)
 */
export const DEFAULT_WEIGHTS: ModelWeights = {
  hormoneWeight: 0.40, // 40% influence
  phaseWeight: 0.30, // 30% influence
  humidityWeight: 0.05,
  uvWeight: 0.03,
  temperatureWeight: 0.02,
  pollutionWeight: 0.05,
  productHistoryWeight: 0.10,
  ingredientCumulativeEffect: 0.05,
  historicalPatternWeight: 0.20,
  sleepWeight: 0.08,
  stressWeight: 0.12,
  personalAdjustments: {}
};

/**
 * Main ML prediction function
 */
export function generatePrediction(
  input: MLModelInput,
  targetDaysAhead: number,
  modelWeights: ModelWeights = DEFAULT_WEIGHTS
): MLPrediction {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + targetDaysAhead);

  const targetCycleDay = ((input.cycleDay + targetDaysAhead - 1) % input.cycleLength) + 1;

  // 1. Calculate base prediction from hormones
  const targetHormones = calculateHormoneLevels(targetCycleDay, input.cycleLength);
  const targetPhase = getPhaseFromCycleDay(targetCycleDay);
  let prediction = predictSkinState(targetHormones, targetPhase);

  const keyFactors: Array<{ factor: string; impact: number; explanation: string }> = [];

  // 2. Apply environmental adjustments
  if (input.humidity !== undefined) {
    const humidityEffect = calculateHumidityEffect(input.humidity);
    prediction.dryness += humidityEffect.dryness * modelWeights.humidityWeight;
    prediction.oiliness += humidityEffect.oiliness * modelWeights.humidityWeight;

    if (Math.abs(humidityEffect.dryness) > 1) {
      keyFactors.push({
        factor: 'Humidity',
        impact: humidityEffect.dryness,
        explanation: input.humidity < 40
          ? 'Low humidity may increase dryness'
          : 'High humidity may help retain moisture'
      });
    }
  }

  if (input.uvIndex !== undefined && input.uvIndex > 5) {
    prediction.sensitivity += 1.5 * modelWeights.uvWeight;
    prediction.inflammation += 1.0 * modelWeights.uvWeight;

    keyFactors.push({
      factor: 'UV Index',
      impact: 1.5,
      explanation: 'High UV exposure increases sensitivity and inflammation risk'
    });
  }

  if (input.pollutionAqi !== undefined && input.pollutionAqi > 100) {
    prediction.inflammation += 2.0 * modelWeights.pollutionWeight;
    prediction.sensitivity += 1.5 * modelWeights.pollutionWeight;

    keyFactors.push({
      factor: 'Air Pollution',
      impact: 2.0,
      explanation: 'High pollution can trigger inflammation and sensitivity'
    });
  }

  // 3. Apply product history effects
  const productEffect = calculateProductHistoryEffect(
    input.recentIngredients,
    input.recentConcentrations
  );

  prediction.dryness += productEffect.dryness * modelWeights.productHistoryWeight;
  prediction.oiliness += productEffect.oiliness * modelWeights.productHistoryWeight;
  prediction.sensitivity += productEffect.sensitivity * modelWeights.productHistoryWeight;
  prediction.breakoutRisk += productEffect.breakoutRisk * modelWeights.productHistoryWeight;

  if (productEffect.overExfoliationRisk) {
    keyFactors.push({
      factor: 'Over-exfoliation',
      impact: 3,
      explanation: 'Recent product usage suggests over-exfoliation risk'
    });
  }

  // 4. Blend with historical patterns (if available)
  if (input.historicalDryness !== undefined) {
    prediction.dryness = blendWithHistory(
      prediction.dryness,
      input.historicalDryness,
      modelWeights.historicalPatternWeight
    );
  }

  if (input.historicalOiliness !== undefined) {
    prediction.oiliness = blendWithHistory(
      prediction.oiliness,
      input.historicalOiliness,
      modelWeights.historicalPatternWeight
    );
  }

  if (input.historicalSensitivity !== undefined) {
    prediction.sensitivity = blendWithHistory(
      prediction.sensitivity,
      input.historicalSensitivity,
      modelWeights.historicalPatternWeight
    );
  }

  if (input.historicalBreakouts !== undefined) {
    prediction.breakoutRisk = blendWithHistory(
      prediction.breakoutRisk,
      input.historicalBreakouts,
      modelWeights.historicalPatternWeight
    );
  }

  // 5. Apply lifestyle adjustments
  if (input.sleepQuality !== undefined && input.sleepQuality < 5) {
    prediction.inflammation += (5 - input.sleepQuality) * 0.3 * modelWeights.sleepWeight;
    prediction.dryness += (5 - input.sleepQuality) * 0.2 * modelWeights.sleepWeight;

    keyFactors.push({
      factor: 'Sleep Quality',
      impact: -(5 - input.sleepQuality) * 0.3,
      explanation: 'Poor sleep can increase inflammation and dryness'
    });
  }

  if (input.stressLevel !== undefined && input.stressLevel > 6) {
    prediction.inflammation += (input.stressLevel - 5) * 0.4 * modelWeights.stressWeight;
    prediction.breakoutRisk += (input.stressLevel - 5) * 0.3 * modelWeights.stressWeight;
    prediction.sensitivity += (input.stressLevel - 5) * 0.2 * modelWeights.stressWeight;

    keyFactors.push({
      factor: 'Stress Level',
      impact: (input.stressLevel - 5) * 0.4,
      explanation: 'High stress increases cortisol, which can trigger inflammation and breakouts'
    });
  }

  // 6. Apply personal adjustments (learned from feedback)
  Object.keys(modelWeights.personalAdjustments).forEach(key => {
    const adjustment = modelWeights.personalAdjustments[key];
    if (key.includes('dryness')) prediction.dryness += adjustment;
    if (key.includes('oiliness')) prediction.oiliness += adjustment;
    if (key.includes('sensitivity')) prediction.sensitivity += adjustment;
    if (key.includes('breakout')) prediction.breakoutRisk += adjustment;
  });

  // 7. Clamp values to valid ranges
  prediction = clampSkinState(prediction);

  // 8. Calculate confidence score
  const confidence = calculateConfidence(input, modelWeights);

  // 9. Generate recommendations based on prediction
  const recommendations = generateRecommendations(prediction, targetPhase);

  // 10. Generate warnings
  const warnings = generateWarnings(prediction, targetPhase, input);

  return {
    targetDate,
    predictedSkinState: prediction,
    confidence,
    keyFactors: keyFactors.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact)).slice(0, 5),
    recommendations,
    warnings
  };
}

/**
 * Generate 7-day forecast
 */
export function generate7DayForecast(
  input: MLModelInput,
  modelWeights: ModelWeights = DEFAULT_WEIGHTS
): MLPrediction[] {
  const forecast: MLPrediction[] = [];

  for (let day = 1; day <= 7; day++) {
    forecast.push(generatePrediction(input, day, modelWeights));
  }

  return forecast;
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function getPhaseFromCycleDay(cycleDay: number): 'menstrual' | 'follicular' | 'ovulatory' | 'luteal' {
  if (cycleDay >= 1 && cycleDay <= 5) return 'menstrual';
  if (cycleDay >= 6 && cycleDay <= 13) return 'follicular';
  if (cycleDay >= 14 && cycleDay <= 16) return 'ovulatory';
  return 'luteal';
}

function calculateHumidityEffect(humidity: number): { dryness: number; oiliness: number } {
  // Low humidity (<40%) increases dryness
  // High humidity (>70%) may increase oiliness slightly
  if (humidity < 40) {
    return {
      dryness: (40 - humidity) * 0.1, // Up to +4 for 0% humidity
      oiliness: 0
    };
  } else if (humidity > 70) {
    return {
      dryness: -(humidity - 70) * 0.05, // Up to -1.5 for 100% humidity
      oiliness: (humidity - 70) * 0.03
    };
  }
  return { dryness: 0, oiliness: 0 };
}

function calculateProductHistoryEffect(
  ingredients: string[],
  concentrations: Record<string, number>
): {
  dryness: number;
  oiliness: number;
  sensitivity: number;
  breakoutRisk: number;
  overExfoliationRisk: boolean;
} {
  let dryness = 0;
  let oiliness = 0;
  let sensitivity = 0;
  let breakoutRisk = 0;
  let exfoliantCount = 0;

  ingredients.forEach(ingredient => {
    const lower = ingredient.toLowerCase();

    // Exfoliants can dry and sensitize
    if (lower.includes('acid') || lower.includes('retinol') || lower.includes('tretinoin')) {
      exfoliantCount++;
      dryness += 0.5;
      sensitivity += 0.3;
    }

    // Niacinamide reduces oiliness
    if (lower.includes('niacinamide')) {
      oiliness -= 0.5;
    }

    // Benzoyl peroxide dries
    if (lower.includes('benzoyl')) {
      dryness += 1.0;
    }

    // Hyaluronic acid hydrates
    if (lower.includes('hyaluronic')) {
      dryness -= 0.5;
    }
  });

  return {
    dryness,
    oiliness,
    sensitivity,
    breakoutRisk,
    overExfoliationRisk: exfoliantCount > 2 // More than 2 exfoliants is risky
  };
}

function blendWithHistory(
  prediction: number,
  historical: number,
  weight: number
): number {
  // Weighted average: more weight on history = more personalized
  return prediction * (1 - weight) + historical * weight;
}

function clampSkinState(state: SkinState): SkinState {
  return {
    dryness: Math.max(0, Math.min(10, state.dryness)),
    oiliness: Math.max(0, Math.min(10, state.oiliness)),
    sensitivity: Math.max(0, Math.min(10, state.sensitivity)),
    inflammation: Math.max(0, Math.min(10, state.inflammation)),
    breakoutRisk: Math.max(0, Math.min(10, state.breakoutRisk)),
    moistureRetention: Math.max(0, Math.min(10, state.moistureRetention)),
    elasticity: Math.max(0, Math.min(10, state.elasticity)),
    radiance: Math.max(0, Math.min(10, state.radiance)),
    cysticAcneRisk: Math.max(0, Math.min(10, state.cysticAcneRisk))
  };
}

function calculateConfidence(input: MLModelInput, weights: ModelWeights): number {
  let confidence = 50; // Base confidence

  // More data = higher confidence
  if (input.historicalDryness !== undefined) confidence += 10;
  if (input.historicalOiliness !== undefined) confidence += 10;
  if (input.historicalSensitivity !== undefined) confidence += 10;

  if (input.humidity !== undefined) confidence += 5;
  if (input.sleepQuality !== undefined) confidence += 5;
  if (input.stressLevel !== undefined) confidence += 5;

  if (input.recentIngredients.length > 0) confidence += 5;

  // Personalization increases confidence
  const personalAdjustmentCount = Object.keys(weights.personalAdjustments).length;
  confidence += Math.min(20, personalAdjustmentCount * 2);

  return Math.min(100, confidence);
}

function generateRecommendations(
  prediction: SkinState,
  phase: string
): string[] {
  const recommendations: string[] = [];

  if (prediction.dryness > 7) {
    recommendations.push('Focus on hydration: Use hyaluronic acid and ceramides');
  }

  if (prediction.sensitivity > 7) {
    recommendations.push('Pause all actives and focus on barrier repair');
  }

  if (prediction.breakoutRisk > 7) {
    recommendations.push('Use BHA (salicylic acid) or benzoyl peroxide for breakout prevention');
  }

  if (prediction.oiliness > 7) {
    recommendations.push('Use oil-control products with niacinamide or BHA');
  }

  if (prediction.inflammation > 7) {
    recommendations.push('Use anti-inflammatory ingredients like niacinamide or azelaic acid');
  }

  if (phase === 'follicular' && prediction.sensitivity < 5) {
    recommendations.push('Optimal time to use retinoids and AHAs - your skin can handle it!');
  }

  if (phase === 'menstrual' && prediction.sensitivity > 6) {
    recommendations.push('Gentle routine recommended - stick to basics during this phase');
  }

  return recommendations.slice(0, 3); // Top 3 recommendations
}

function generateWarnings(
  prediction: SkinState,
  phase: string,
  input: MLModelInput
): string[] {
  const warnings: string[] = [];

  if (prediction.sensitivity > 8 && input.recentIngredients.some(i =>
    i.toLowerCase().includes('retinol') || i.toLowerCase().includes('acid')
  )) {
    warnings.push('⚠️ High sensitivity predicted - consider pausing actives');
  }

  if (prediction.cysticAcneRisk > 7 && phase === 'luteal') {
    warnings.push('⚠️ Cystic acne risk high in late luteal phase - spot treat early');
  }

  if (prediction.inflammation > 8) {
    warnings.push('⚠️ High inflammation predicted - avoid irritating ingredients');
  }

  if (input.uvIndex !== undefined && input.uvIndex > 7 &&
      input.recentIngredients.some(i => i.toLowerCase().includes('retinol'))) {
    warnings.push('⚠️ High UV + retinoid use = photosensitivity risk. Use SPF 50+');
  }

  return warnings;
}

/**
 * Compare prediction accuracy to actual outcome
 * Used for reinforcement learning
 */
export function calculatePredictionError(
  predicted: SkinState,
  actual: Partial<SkinState>
): {
  overallError: number;
  metricErrors: Record<string, number>;
} {
  const metricErrors: Record<string, number> = {};
  let totalError = 0;
  let metricCount = 0;

  const metrics: (keyof SkinState)[] = [
    'dryness',
    'oiliness',
    'sensitivity',
    'inflammation',
    'breakoutRisk'
  ];

  metrics.forEach(metric => {
    if (actual[metric] !== undefined) {
      const error = Math.abs(predicted[metric] - actual[metric]!);
      metricErrors[metric] = error;
      totalError += error;
      metricCount++;
    }
  });

  return {
    overallError: metricCount > 0 ? totalError / metricCount : 0,
    metricErrors
  };
}
