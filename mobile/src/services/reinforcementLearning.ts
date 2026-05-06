/**
 * REINFORCEMENT LEARNING LOOP
 * Continuous model improvement based on user feedback and outcomes
 */

import { SkinState } from './phaseDermatologyMatrix';
import { ModelWeights, DEFAULT_WEIGHTS, calculatePredictionError } from './mlModelService';

export interface UserFeedback {
  userId: string;
  date: Date;
  recommendationId?: string;

  // User ratings (1-5 scale)
  effectivenessRating?: number; // How well did the recommendation work?
  satisfactionRating?: number; // How satisfied were you?

  // Outcome comparison
  expectedOutcome?: string;
  actualOutcome?: string;

  // Predicted vs actual skin state
  predictedSkinState?: SkinState;
  actualSkinState?: Partial<SkinState>;

  // Specific feedback
  experiencedIrritation?: boolean;
  experiencedDryness?: boolean;
  experiencedBreakout?: boolean;
  experiencedImprovement?: boolean;

  // Free text
  notes?: string;
}

export interface ModelAdjustment {
  userId: string;
  timestamp: Date;
  adjustmentType: 'ingredient_weight' | 'phase_pattern' | 'frequency_rule' | 'environmental_weight' | 'lifestyle_weight';
  parameterName: string;
  oldValue: number;
  newValue: number;
  reason: string;
  triggeredByFeedbackId?: string;
}

export interface RewardSignal {
  value: number; // -1.0 to +1.0
  components: {
    accuracyReward: number;
    satisfactionReward: number;
    safetyPenalty: number;
    improvementBonus: number;
  };
}

/**
 * Calculate reward signal from user feedback
 * Positive rewards reinforce good predictions, negative rewards penalize bad ones
 */
export function calculateRewardSignal(feedback: UserFeedback): RewardSignal {
  let accuracyReward = 0;
  let satisfactionReward = 0;
  let safetyPenalty = 0;
  let improvementBonus = 0;

  // 1. Accuracy reward based on prediction error
  if (feedback.predictedSkinState && feedback.actualSkinState) {
    const { overallError } = calculatePredictionError(
      feedback.predictedSkinState,
      feedback.actualSkinState
    );

    // Low error = high reward (0-2 error = +0.3, 2-5 error = 0, >5 error = -0.3)
    if (overallError < 2) {
      accuracyReward = 0.3;
    } else if (overallError > 5) {
      accuracyReward = -0.3;
    }
  }

  // 2. Satisfaction reward
  if (feedback.effectivenessRating !== undefined) {
    // 5 = +0.4, 4 = +0.2, 3 = 0, 2 = -0.2, 1 = -0.4
    satisfactionReward = (feedback.effectivenessRating - 3) * 0.2;
  }

  if (feedback.satisfactionRating !== undefined) {
    satisfactionReward += (feedback.satisfactionRating - 3) * 0.1;
  }

  // 3. Safety penalty for negative outcomes
  if (feedback.experiencedIrritation) {
    safetyPenalty = -0.5; // Heavy penalty for causing irritation
  }

  if (feedback.experiencedBreakout && !feedback.predictedSkinState?.breakoutRisk) {
    safetyPenalty -= 0.3; // Penalty for not predicting a breakout
  }

  // 4. Improvement bonus
  if (feedback.experiencedImprovement) {
    improvementBonus = 0.3; // Reward for helping the user
  }

  // Total reward (clamped to -1 to +1)
  const totalReward = Math.max(-1, Math.min(1,
    accuracyReward + satisfactionReward + safetyPenalty + improvementBonus
  ));

  return {
    value: totalReward,
    components: {
      accuracyReward,
      satisfactionReward,
      safetyPenalty,
      improvementBonus
    }
  };
}

/**
 * Update model weights based on reward signal
 * Uses gradient descent-like approach to adjust weights
 */
export function adjustModelWeights(
  currentWeights: ModelWeights,
  feedback: UserFeedback,
  rewardSignal: RewardSignal,
  learningRate: number = 0.05 // How quickly to adapt (0.01-0.1)
): { updatedWeights: ModelWeights; adjustments: ModelAdjustment[] } {
  const updatedWeights = { ...currentWeights };
  const adjustments: ModelAdjustment[] = [];

  // 1. If prediction was inaccurate, adjust relevant weights
  if (feedback.predictedSkinState && feedback.actualSkinState) {
    const { metricErrors } = calculatePredictionError(
      feedback.predictedSkinState,
      feedback.actualSkinState
    );

    // If we consistently under-predict dryness, increase humidity weight
    if (metricErrors.dryness && metricErrors.dryness > 3) {
      const adjustment = rewardSignal.value * learningRate;
      const oldValue = updatedWeights.humidityWeight;
      updatedWeights.humidityWeight = Math.max(0, Math.min(1, oldValue + adjustment));

      adjustments.push({
        userId: feedback.userId,
        timestamp: new Date(),
        adjustmentType: 'environmental_weight',
        parameterName: 'humidityWeight',
        oldValue,
        newValue: updatedWeights.humidityWeight,
        reason: `Adjusted humidity weight due to dryness prediction error of ${metricErrors.dryness.toFixed(2)}`,
        triggeredByFeedbackId: feedback.recommendationId
      });
    }

    // If we under-predicted breakouts, increase product history weight
    if (metricErrors.breakoutRisk && metricErrors.breakoutRisk > 3) {
      const adjustment = rewardSignal.value * learningRate * 0.5;
      const oldValue = updatedWeights.productHistoryWeight;
      updatedWeights.productHistoryWeight = Math.max(0, Math.min(1, oldValue + adjustment));

      adjustments.push({
        userId: feedback.userId,
        timestamp: new Date(),
        adjustmentType: 'phase_pattern',
        parameterName: 'productHistoryWeight',
        oldValue,
        newValue: updatedWeights.productHistoryWeight,
        reason: `Adjusted product history weight due to breakout prediction error of ${metricErrors.breakoutRisk.toFixed(2)}`
      });
    }

    // If we under-predicted sensitivity, increase stress/sleep weights
    if (metricErrors.sensitivity && metricErrors.sensitivity > 3) {
      const adjustment = rewardSignal.value * learningRate * 0.3;
      const oldValue = updatedWeights.stressWeight;
      updatedWeights.stressWeight = Math.max(0, Math.min(1, oldValue + adjustment));

      adjustments.push({
        userId: feedback.userId,
        timestamp: new Date(),
        adjustmentType: 'lifestyle_weight',
        parameterName: 'stressWeight',
        oldValue,
        newValue: updatedWeights.stressWeight,
        reason: `Adjusted stress weight due to sensitivity prediction error of ${metricErrors.sensitivity.toFixed(2)}`
      });
    }
  }

  // 2. If irritation occurred, increase safety checks
  if (feedback.experiencedIrritation) {
    // Reduce product history weight to be more conservative
    const oldValue = updatedWeights.productHistoryWeight;
    updatedWeights.productHistoryWeight = Math.max(0, oldValue - 0.05);

    adjustments.push({
      userId: feedback.userId,
      timestamp: new Date(),
      adjustmentType: 'ingredient_weight',
      parameterName: 'productHistoryWeight',
      oldValue,
      newValue: updatedWeights.productHistoryWeight,
      reason: 'User experienced irritation - reducing product intensity recommendations'
    });
  }

  // 3. If improvement occurred, reinforce current approach
  if (feedback.experiencedImprovement && rewardSignal.value > 0) {
    // Slightly increase historical pattern weight (trust user's unique patterns more)
    const oldValue = updatedWeights.historicalPatternWeight;
    updatedWeights.historicalPatternWeight = Math.min(0.5, oldValue + 0.02);

    adjustments.push({
      userId: feedback.userId,
      timestamp: new Date(),
      adjustmentType: 'phase_pattern',
      parameterName: 'historicalPatternWeight',
      oldValue,
      newValue: updatedWeights.historicalPatternWeight,
      reason: 'User experienced improvement - increasing personalization'
    });
  }

  // 4. Store personal adjustments for future use
  const adjustmentKey = `${feedback.date.toISOString()}_${rewardSignal.value > 0 ? 'positive' : 'negative'}`;
  updatedWeights.personalAdjustments[adjustmentKey] = rewardSignal.value * 0.1;

  return { updatedWeights, adjustments };
}

/**
 * Analyze multiple feedback instances to detect patterns
 * Used to make broader adjustments to the model
 */
export function analyzePatterns(
  feedbackHistory: UserFeedback[],
  currentWeights: ModelWeights
): {
  patterns: Array<{
    pattern: string;
    frequency: number;
    suggestedAdjustment: string;
  }>;
  recommendations: string[];
} {
  const patterns: Array<{
    pattern: string;
    frequency: number;
    suggestedAdjustment: string;
  }> = [];

  const recommendations: string[] = [];

  // Pattern 1: Consistent irritation during specific phase
  const irritationByPhase: Record<string, number> = {};
  feedbackHistory.forEach(fb => {
    if (fb.experiencedIrritation && fb.expectedOutcome) {
      const phase = fb.expectedOutcome; // Assuming this contains phase info
      irritationByPhase[phase] = (irritationByPhase[phase] || 0) + 1;
    }
  });

  Object.entries(irritationByPhase).forEach(([phase, count]) => {
    if (count > 2) {
      patterns.push({
        pattern: `Frequent irritation during ${phase} phase`,
        frequency: count,
        suggestedAdjustment: `Reduce active ingredient intensity during ${phase} phase`
      });

      recommendations.push(`Consider gentler products during ${phase} phase`);
    }
  });

  // Pattern 2: Consistent under-prediction of breakouts
  const breakoutMispredictions = feedbackHistory.filter(fb =>
    fb.experiencedBreakout &&
    fb.predictedSkinState &&
    fb.predictedSkinState.breakoutRisk < 5
  ).length;

  if (breakoutMispredictions > 3) {
    patterns.push({
      pattern: 'Under-predicting breakouts',
      frequency: breakoutMispredictions,
      suggestedAdjustment: 'Increase sensitivity to breakout risk factors'
    });

    recommendations.push('Model should be more conservative with breakout predictions');
  }

  // Pattern 3: Consistent over-prediction of dryness
  const drynessMispredictions = feedbackHistory.filter(fb =>
    fb.predictedSkinState &&
    fb.actualSkinState?.dryness &&
    fb.predictedSkinState.dryness - fb.actualSkinState.dryness > 3
  ).length;

  if (drynessMispredictions > 3) {
    patterns.push({
      pattern: 'Over-predicting dryness',
      frequency: drynessMispredictions,
      suggestedAdjustment: 'Reduce humidity weight or increase moisturizer effect weight'
    });
  }

  // Pattern 4: High satisfaction = current approach is working
  const highSatisfaction = feedbackHistory.filter(fb =>
    fb.satisfactionRating && fb.satisfactionRating >= 4
  ).length;

  if (highSatisfaction > feedbackHistory.length * 0.7) {
    recommendations.push('Model is performing well - maintain current approach');
  }

  return { patterns, recommendations };
}

/**
 * Apply batch adjustments from pattern analysis
 */
export function applyBatchAdjustments(
  currentWeights: ModelWeights,
  patterns: Array<{ pattern: string; frequency: number; suggestedAdjustment: string }>
): { updatedWeights: ModelWeights; adjustments: ModelAdjustment[] } {
  const updatedWeights = { ...currentWeights };
  const adjustments: ModelAdjustment[] = [];

  patterns.forEach(({ pattern, frequency, suggestedAdjustment }) => {
    if (pattern.includes('irritation') && pattern.includes('menstrual')) {
      // Reduce actives during menstrual phase
      const adjustmentKey = 'menstrual_sensitivity_adjustment';
      const oldValue = updatedWeights.personalAdjustments[adjustmentKey] || 0;
      updatedWeights.personalAdjustments[adjustmentKey] = oldValue - 0.5;

      adjustments.push({
        userId: 'batch',
        timestamp: new Date(),
        adjustmentType: 'phase_pattern',
        parameterName: adjustmentKey,
        oldValue,
        newValue: updatedWeights.personalAdjustments[adjustmentKey],
        reason: suggestedAdjustment
      });
    }

    if (pattern.includes('Under-predicting breakouts')) {
      const oldValue = updatedWeights.productHistoryWeight;
      updatedWeights.productHistoryWeight = Math.min(0.25, oldValue + 0.05);

      adjustments.push({
        userId: 'batch',
        timestamp: new Date(),
        adjustmentType: 'ingredient_weight',
        parameterName: 'productHistoryWeight',
        oldValue,
        newValue: updatedWeights.productHistoryWeight,
        reason: suggestedAdjustment
      });
    }

    if (pattern.includes('Over-predicting dryness')) {
      const oldValue = updatedWeights.humidityWeight;
      updatedWeights.humidityWeight = Math.max(0.01, oldValue - 0.02);

      adjustments.push({
        userId: 'batch',
        timestamp: new Date(),
        adjustmentType: 'environmental_weight',
        parameterName: 'humidityWeight',
        oldValue,
        newValue: updatedWeights.humidityWeight,
        reason: suggestedAdjustment
      });
    }
  });

  return { updatedWeights, adjustments };
}

/**
 * Complete reinforcement learning cycle
 * Call this after each user feedback submission
 */
export function runReinforcementLearningCycle(
  feedback: UserFeedback,
  currentWeights: ModelWeights,
  feedbackHistory: UserFeedback[],
  learningRate: number = 0.05
): {
  updatedWeights: ModelWeights;
  rewardSignal: RewardSignal;
  adjustments: ModelAdjustment[];
  patterns?: Array<{ pattern: string; frequency: number; suggestedAdjustment: string }>;
  recommendations?: string[];
} {
  // 1. Calculate reward signal
  const rewardSignal = calculateRewardSignal(feedback);

  // 2. Adjust weights based on this feedback
  const { updatedWeights, adjustments } = adjustModelWeights(
    currentWeights,
    feedback,
    rewardSignal,
    learningRate
  );

  // 3. If we have enough history (>20 feedbacks), analyze patterns
  if (feedbackHistory.length >= 20) {
    const { patterns, recommendations } = analyzePatterns(feedbackHistory, updatedWeights);

    // 4. Apply batch adjustments if patterns are detected
    if (patterns.length > 0) {
      const batchResult = applyBatchAdjustments(updatedWeights, patterns);
      adjustments.push(...batchResult.adjustments);

      return {
        updatedWeights: batchResult.updatedWeights,
        rewardSignal,
        adjustments,
        patterns,
        recommendations
      };
    }
  }

  return {
    updatedWeights,
    rewardSignal,
    adjustments
  };
}

/**
 * Get model performance metrics over time
 */
export function calculateModelPerformance(
  feedbackHistory: UserFeedback[]
): {
  averageAccuracy: number;
  averageSatisfaction: number;
  improvementRate: number;
  safetyScore: number;
  totalFeedbacks: number;
} {
  if (feedbackHistory.length === 0) {
    return {
      averageAccuracy: 0,
      averageSatisfaction: 0,
      improvementRate: 0,
      safetyScore: 100,
      totalFeedbacks: 0
    };
  }

  let totalAccuracy = 0;
  let accuracyCount = 0;
  let totalSatisfaction = 0;
  let satisfactionCount = 0;
  let improvementCount = 0;
  let irritationCount = 0;

  feedbackHistory.forEach(fb => {
    if (fb.predictedSkinState && fb.actualSkinState) {
      const { overallError } = calculatePredictionError(
        fb.predictedSkinState,
        fb.actualSkinState
      );
      totalAccuracy += Math.max(0, 10 - overallError); // Convert error to accuracy score
      accuracyCount++;
    }

    if (fb.satisfactionRating) {
      totalSatisfaction += fb.satisfactionRating;
      satisfactionCount++;
    }

    if (fb.experiencedImprovement) improvementCount++;
    if (fb.experiencedIrritation) irritationCount++;
  });

  return {
    averageAccuracy: accuracyCount > 0 ? (totalAccuracy / accuracyCount) * 10 : 0, // 0-100 scale
    averageSatisfaction: satisfactionCount > 0 ? (totalSatisfaction / satisfactionCount) * 20 : 0, // 0-100 scale
    improvementRate: (improvementCount / feedbackHistory.length) * 100,
    safetyScore: Math.max(0, 100 - (irritationCount / feedbackHistory.length) * 100),
    totalFeedbacks: feedbackHistory.length
  };
}
