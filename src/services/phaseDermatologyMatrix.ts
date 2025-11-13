/**
 * PHASE-DERMATOLOGY MATRIX
 * Maps hormonal phases to predicted skin behaviors
 */

export interface HormoneLevel {
  estrogen: number; // 0-100 relative scale
  progesterone: number; // 0-100 relative scale
  androgen: number; // 0-100 relative scale
}

export interface SkinState {
  dryness: number; // 0-10 scale
  oiliness: number; // 0-10 scale
  sensitivity: number; // 0-10 scale
  inflammation: number; // 0-10 scale
  breakoutRisk: number; // 0-10 scale
  moistureRetention: number; // 0-10 scale
  elasticity: number; // 0-10 scale
  radiance: number; // 0-10 scale
  cysticAcneRisk: number; // 0-10 scale
}

export interface PhasePattern {
  phaseName: string;
  hormones: HormoneLevel;
  predictedSkin: SkinState;
  keyCharacteristics: string[];
  recommendedFocus: string[];
}

/**
 * Calculate hormone levels based on cycle day
 * Based on typical 28-day cycle physiology
 */
export function calculateHormoneLevels(cycleDay: number, cycleLength: number = 28): HormoneLevel {
  // Menstrual phase (days 1-5): Low everything
  if (cycleDay >= 1 && cycleDay <= 5) {
    return {
      estrogen: 20,
      progesterone: 10,
      androgen: 30
    };
  }

  // Follicular phase (days 6-13): Rising estrogen
  if (cycleDay >= 6 && cycleDay <= 13) {
    const progress = (cycleDay - 5) / 8; // 0 to 1
    return {
      estrogen: 30 + (progress * 65), // 30 → 95
      progesterone: 15,
      androgen: 35
    };
  }

  // Ovulatory phase (days 14-16): Peak estrogen
  if (cycleDay >= 14 && cycleDay <= 16) {
    return {
      estrogen: 95,
      progesterone: 40,
      androgen: 40
    };
  }

  // Early luteal (days 17-21): Rising progesterone
  if (cycleDay >= 17 && cycleDay <= 21) {
    const progress = (cycleDay - 16) / 5; // 0 to 1
    return {
      estrogen: 60,
      progesterone: 40 + (progress * 40), // 40 → 80
      androgen: 50 + (progress * 20) // 50 → 70
    };
  }

  // Late luteal (days 22-28): High progesterone & androgens
  return {
    estrogen: 40,
    progesterone: 80,
    androgen: 70
  };
}

/**
 * Predict skin state based on hormone levels
 * Uses physiological correlations between hormones and skin behavior
 */
export function predictSkinState(hormones: HormoneLevel, phase: string): SkinState {
  const { estrogen, progesterone, androgen } = hormones;

  // Estrogen improves skin quality (collagen, elasticity, moisture)
  // Progesterone increases oil production and water retention
  // Androgens increase sebum production and inflammation

  return {
    // Dryness inversely correlated with estrogen and progesterone
    dryness: Math.max(0, 10 - (estrogen / 10 + progesterone / 20)),

    // Oiliness directly correlated with progesterone and androgens
    oiliness: Math.min(10, (progesterone / 10 + androgen / 8)),

    // Sensitivity highest when hormones are low (menstrual) or fluctuating
    sensitivity: phase === 'menstrual' ? 8 : Math.max(2, 10 - estrogen / 10),

    // Inflammation correlated with androgens and low estrogen
    inflammation: Math.min(10, (androgen / 8 - estrogen / 20 + 3)),

    // Breakout risk highest with androgens and progesterone
    breakoutRisk: Math.min(10, (androgen / 7 + progesterone / 15)),

    // Moisture retention improves with estrogen
    moistureRetention: Math.min(10, estrogen / 10),

    // Elasticity improves with estrogen
    elasticity: Math.min(10, estrogen / 10),

    // Radiance peaks with high estrogen
    radiance: Math.min(10, estrogen / 10),

    // Cystic acne risk peaks in late luteal with high androgens
    cysticAcneRisk: phase === 'luteal' ? Math.min(10, androgen / 10) : Math.min(5, androgen / 15)
  };
}

/**
 * Get the complete phase-dermatology pattern for a given cycle day
 */
export function getPhasePattern(cycleDay: number, cycleLength: number = 28): PhasePattern {
  let phaseName: string;
  let keyCharacteristics: string[];
  let recommendedFocus: string[];

  // Determine phase
  if (cycleDay >= 1 && cycleDay <= 5) {
    phaseName = 'menstrual';
    keyCharacteristics = [
      'Maximum skin sensitivity',
      'Reduced moisture retention',
      'Low inflammation threshold',
      'Compromised barrier function'
    ];
    recommendedFocus = [
      'Gentle, minimal routine',
      'Focus on hydration and barrier repair',
      'Avoid all exfoliants and strong actives',
      'Prioritize ceramides and soothing ingredients'
    ];
  } else if (cycleDay >= 6 && cycleDay <= 13) {
    phaseName = 'follicular';
    keyCharacteristics = [
      'Improved skin strength and elasticity',
      'Enhanced collagen production',
      'Higher tolerance for actives',
      'Best time for treatments'
    ];
    recommendedFocus = [
      'Maximum active ingredient intensity',
      'Retinoids every other night',
      'AHAs 2x per week',
      'Introduce new treatments if needed'
    ];
  } else if (cycleDay >= 14 && cycleDay <= 16) {
    phaseName = 'ovulatory';
    keyCharacteristics = [
      'Peak skin radiance and glow',
      'Maximum elasticity',
      'Optimal moisture levels',
      'Natural luminosity'
    ];
    recommendedFocus = [
      'Maintain results with moderate actives',
      'Focus on antioxidants (Vitamin C)',
      'Peptides for glow enhancement',
      'Protect with SPF'
    ];
  } else {
    phaseName = 'luteal';
    keyCharacteristics = [
      'Increased sebum production',
      'Higher inflammation risk',
      'Cystic acne vulnerability',
      'Water retention and puffiness'
    ];
    recommendedFocus = [
      'Oil control with BHAs',
      'Anti-inflammatory ingredients',
      'Reduce retinoid frequency if sensitive',
      'Spot treatments for breakouts'
    ];
  }

  const hormones = calculateHormoneLevels(cycleDay, cycleLength);
  const predictedSkin = predictSkinState(hormones, phaseName);

  return {
    phaseName,
    hormones,
    predictedSkin,
    keyCharacteristics,
    recommendedFocus
  };
}

/**
 * Compare current skin observation with predicted state
 * Returns deviation score (0 = perfect match, 10 = completely off)
 */
export function calculatePredictionDeviation(
  predicted: SkinState,
  actual: Partial<SkinState>
): number {
  let totalDeviation = 0;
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
      const deviation = Math.abs(predicted[metric] - actual[metric]!);
      totalDeviation += deviation;
      metricCount++;
    }
  });

  return metricCount > 0 ? totalDeviation / metricCount : 0;
}

/**
 * Get 7-day skin forecast for a user
 */
export function getForecast(
  startCycleDay: number,
  cycleLength: number = 28,
  days: number = 7
): PhasePattern[] {
  const forecast: PhasePattern[] = [];

  for (let i = 0; i < days; i++) {
    const cycleDay = ((startCycleDay + i - 1) % cycleLength) + 1;
    forecast.push(getPhasePattern(cycleDay, cycleLength));
  }

  return forecast;
}

/**
 * Analyze historical data to detect user-specific phase patterns
 * This builds personalized deviations from the baseline model
 */
export interface UserPhasePattern {
  userId: string;
  phase: string;
  observationCount: number;
  avgDryness: number;
  avgOiliness: number;
  avgSensitivity: number;
  avgInflammation: number;
  avgBreakouts: number;
  avgMoisture: number;
  avgElasticity: number;
  avgRadiance: number;
  confidenceScore: number; // 0-100
}

/**
 * Calculate user-specific adjustments to the base model
 */
export function calculateUserAdjustments(
  baselinePrediction: SkinState,
  userPattern: UserPhasePattern
): SkinState {
  // Blend baseline with user-specific patterns based on confidence
  const confidence = userPattern.confidenceScore / 100;

  return {
    dryness: baselinePrediction.dryness * (1 - confidence) + userPattern.avgDryness * confidence,
    oiliness: baselinePrediction.oiliness * (1 - confidence) + userPattern.avgOiliness * confidence,
    sensitivity: baselinePrediction.sensitivity * (1 - confidence) + userPattern.avgSensitivity * confidence,
    inflammation: baselinePrediction.inflammation * (1 - confidence) + userPattern.avgInflammation * confidence,
    breakoutRisk: baselinePrediction.breakoutRisk * (1 - confidence) + userPattern.avgBreakouts * confidence,
    moistureRetention: baselinePrediction.moistureRetention * (1 - confidence) + userPattern.avgMoisture * confidence,
    elasticity: baselinePrediction.elasticity * (1 - confidence) + userPattern.avgElasticity * confidence,
    radiance: baselinePrediction.radiance * (1 - confidence) + userPattern.avgRadiance * confidence,
    cysticAcneRisk: baselinePrediction.cysticAcneRisk // Keep baseline for specific risks
  };
}
