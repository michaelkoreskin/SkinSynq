# Learning Model Implementation Guide

## Quick Start

This guide will help you integrate the learning model into your Kore app.

## 1. Database Setup

### Supabase Configuration

1. Create a new Supabase project at https://supabase.com
2. Navigate to SQL Editor
3. Run the schema file:
   ```bash
   # Copy the schema
   cat supabase/learning-model-schema.sql

   # Paste into Supabase SQL Editor and execute
   ```

4. Verify tables were created:
   ```sql
   SELECT table_name FROM information_schema.tables
   WHERE table_schema = 'public';
   ```

5. Add your Supabase credentials to `.env`:
   ```bash
   EXPO_PUBLIC_VIBECODE_SUPABASE_URL=your_project_url
   EXPO_PUBLIC_VIBECODE_SUPABASE_ANON_KEY=your_anon_key
   ```

## 2. Basic Usage Examples

### Example 1: Generate Prediction for Today

```typescript
import { generatePrediction, MLModelInput } from './src/services/mlModelService';
import { getPhasePattern } from './src/services/phaseDermatologyMatrix';

// Get user's current cycle info
const cycleDay = 15; // From user profile
const phase = 'ovulatory';

// Get predicted skin state
const phasePattern = getPhasePattern(cycleDay, 28);

// Prepare input
const input: MLModelInput = {
  cycleDay: 15,
  cycleLength: 28,
  phase: 'ovulatory',
  estrogen: phasePattern.hormones.estrogen,
  progesterone: phasePattern.hormones.progesterone,
  androgen: phasePattern.hormones.androgen,
  recentIngredients: ['Retinol', 'Niacinamide', 'Hyaluronic Acid'],
  recentConcentrations: {
    'Retinol': 0.5,
    'Niacinamide': 10,
    'Hyaluronic Acid': 2
  },
  humidity: 45, // Optional: from weather API
  sleepQuality: 7, // Optional: from user tracking
  stressLevel: 4 // Optional: from user tracking
};

// Generate prediction for tomorrow
const prediction = generatePrediction(input, 1);

console.log('Tomorrow prediction:', prediction);
// Output:
// {
//   targetDate: Date,
//   predictedSkinState: { dryness: 4, sensitivity: 3, breakoutRisk: 2 ... },
//   confidence: 75,
//   keyFactors: [
//     { factor: 'Ovulatory Phase', impact: 5, explanation: '...' }
//   ],
//   recommendations: ['Use Vitamin C for radiance enhancement'],
//   warnings: []
// }
```

### Example 2: Generate Dynamic Routine

```typescript
import { generateDynamicRoutine } from './src/services/predictiveSequencingEngine';
import { generate7DayForecast } from './src/services/mlModelService';

// Get 7-day forecast
const forecast = generate7DayForecast(input);

// Prepare routine input
const routineInput = {
  userId: 'user-123',
  currentDate: new Date(),
  cycleDay: 15,
  phase: 'ovulatory',
  prediction: forecast[0], // Today's prediction
  availableProducts: [
    {
      name: 'CeraVe Hydrating Cleanser',
      category: 'cleanser',
      ingredients: ['Ceramides', 'Hyaluronic Acid']
    },
    {
      name: 'The Ordinary Retinol 0.5%',
      category: 'treatment',
      ingredients: ['Retinol'],
      concentration: { 'Retinol': 0.5 }
    },
    {
      name: 'Neutrogena Hydro Boost',
      category: 'moisturizer',
      ingredients: ['Hyaluronic Acid']
    },
    {
      name: 'La Roche-Posay SPF 50',
      category: 'sunscreen',
      ingredients: []
    }
  ],
  toleranceLevel: 'normal'
};

// Generate routine
const routine = generateDynamicRoutine(routineInput);

console.log('Morning routine:', routine.morningRoutine);
console.log('Evening routine:', routine.eveningRoutine);
console.log('Warnings:', routine.warnings);
console.log('Phase guidance:', routine.phaseGuidance);
```

### Example 3: Safety Check

```typescript
import { evaluateSafetyRules, generateSafetyReport } from './src/services/safetyContraindications';

const safetyInput = {
  phase: 'menstrual',
  ingredients: ['Retinol', 'Glycolic Acid', 'Salicylic Acid'],
  skinState: {
    dryness: 7,
    sensitivity: 8,
    inflammation: 6,
    // ... other metrics
  },
  isPregnant: false
};

const safetyReport = generateSafetyReport(safetyInput);

console.log('Safety score:', safetyReport.safetyScore); // 40
console.log('Risk level:', safetyReport.riskLevel); // 'high'
console.log('Summary:', safetyReport.summary);
// "🚨 Important safety concerns detected..."

console.log('Violations:', safetyReport.violations);
// [
//   {
//     rule: { ruleName: 'Retinoid + AHA same routine', ... },
//     affectedIngredients: ['Retinol', 'Glycolic Acid']
//   },
//   {
//     rule: { ruleName: 'High sensitivity with actives', ... },
//     affectedIngredients: ['Retinol', 'Glycolic Acid', 'Salicylic Acid']
//   }
// ]

console.log('Recommendations:', safetyReport.recommendations);
// [
//   'Pause Retinol, Glycolic Acid, Salicylic Acid for 3-5 days',
//   'Consider alternatives: Ceramides, Centella Asiatica'
// ]
```

### Example 4: Submit Feedback & Learn

```typescript
import { runReinforcementLearningCycle, UserFeedback } from './src/services/reinforcementLearning';
import { DEFAULT_WEIGHTS } from './src/services/mlModelService';

// User completes routine and provides feedback
const feedback: UserFeedback = {
  userId: 'user-123',
  date: new Date(),
  recommendationId: 'rec-456',

  // Ratings
  effectivenessRating: 5, // 1-5 scale
  satisfactionRating: 4,

  // Predicted vs actual comparison
  predictedSkinState: prediction.predictedSkinState,
  actualSkinState: {
    dryness: 3, // Actual observation
    oiliness: 5,
    sensitivity: 2,
    breakoutRisk: 1
  },

  // Flags
  experiencedIrritation: false,
  experiencedImprovement: true,

  notes: 'Skin felt amazing today!'
};

// Get user's feedback history (from database)
const feedbackHistory: UserFeedback[] = []; // Load from Supabase

// Run reinforcement learning
const learningResult = runReinforcementLearningCycle(
  feedback,
  DEFAULT_WEIGHTS, // Or load user's personalized weights
  feedbackHistory,
  0.05 // learning rate
);

console.log('Reward signal:', learningResult.rewardSignal.value); // +0.9
console.log('Adjustments made:', learningResult.adjustments);
// [
//   {
//     parameterName: 'historicalPatternWeight',
//     oldValue: 0.20,
//     newValue: 0.22,
//     reason: 'User experienced improvement - increasing personalization'
//   }
// ]

// Save updated weights to database for next prediction
// await saveModelWeights(userId, learningResult.updatedWeights);
```

## 3. Integration Points

### A. Connect to Existing Cycle Tracking

```typescript
// In your existing cycle tracking screen
import { calculateHormoneLevels, getPhasePattern } from './src/services/phaseDermatologyMatrix';

const cycleDay = calculateCycleDay(lastPeriodDate, new Date());
const phasePattern = getPhasePattern(cycleDay, userCycleLength);

// Display hormone levels and predicted skin state
console.log('Hormones:', phasePattern.hormones);
console.log('Predicted skin:', phasePattern.predictedSkin);
console.log('Key characteristics:', phasePattern.keyCharacteristics);
```

### B. Connect to Symptom Tracking

```typescript
// After user logs symptoms
import { supabase } from './src/lib/supabase';

await supabase.from('skin_observations').insert({
  user_id: userId,
  date: new Date().toISOString().split('T')[0],
  cycle_day: cycleDay,
  phase: currentPhase,
  dryness_level: userInput.dryness,
  oiliness_level: userInput.oiliness,
  sensitivity_level: userInput.sensitivity,
  inflammation_level: userInput.inflammation,
  breakout_severity: userInput.breakouts
});

// This data will be used for future predictions
```

### C. Connect to Routine Screen

```typescript
// In your routine screen
import { generateDynamicRoutine } from './src/services/predictiveSequencingEngine';
import { generate7DayForecast } from './src/services/mlModelService';

// Generate personalized routine
const routine = generateDynamicRoutine({
  userId,
  currentDate: new Date(),
  cycleDay,
  phase,
  prediction: todaysPrediction,
  availableProducts: userShelfProducts,
  toleranceLevel: userProfile.toleranceLevel
});

// Display routine with warnings
{routine.morningRoutine.map(step => (
  <RoutineStep key={step.stepNumber} step={step} />
))}

{routine.warnings.map(warning => (
  <WarningBanner key={warning} message={warning} />
))}
```

## 4. API Layer (To Be Built)

Create a service to interact with Supabase:

```typescript
// src/services/learningModelAPI.ts

import { supabase } from '../lib/supabase';
import { ModelWeights } from './mlModelService';

export const learningModelAPI = {
  // Save prediction
  async savePrediction(userId: string, prediction: any) {
    const { data, error } = await supabase
      .from('predictions')
      .insert({
        user_id: userId,
        prediction_date: new Date().toISOString(),
        target_date: prediction.targetDate.toISOString(),
        predicted_dryness: prediction.predictedSkinState.dryness,
        predicted_oiliness: prediction.predictedSkinState.oiliness,
        // ... other fields
      });

    return { data, error };
  },

  // Update with actual outcome
  async updatePredictionWithActual(predictionId: string, actualState: any) {
    const { data, error } = await supabase
      .from('predictions')
      .update({
        actual_dryness: actualState.dryness,
        actual_oiliness: actualState.oiliness,
        // ... calculate prediction_error
      })
      .eq('id', predictionId);

    return { data, error };
  },

  // Load user's model weights
  async loadModelWeights(userId: string): Promise<ModelWeights | null> {
    const { data, error } = await supabase
      .from('ml_model_weights')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error || !data) return null;
    return data.weights as ModelWeights;
  },

  // Save updated model weights
  async saveModelWeights(userId: string, weights: ModelWeights) {
    const { data, error } = await supabase
      .from('ml_model_weights')
      .insert({
        user_id: userId,
        weights: weights,
        training_cycles: 1
      });

    return { data, error };
  },

  // Get user's phase patterns
  async getPhasePatterns(userId: string) {
    const { data, error } = await supabase
      .from('phase_skin_patterns')
      .select('*')
      .eq('user_id', userId);

    return { data, error };
  }
};
```

## 5. Testing

### Unit Tests

```typescript
// __tests__/phaseDermatologyMatrix.test.ts

import { calculateHormoneLevels, predictSkinState } from '../src/services/phaseDermatologyMatrix';

describe('Phase Dermatology Matrix', () => {
  test('calculates menstrual phase hormones', () => {
    const hormones = calculateHormoneLevels(3, 28);
    expect(hormones.estrogen).toBe(20);
    expect(hormones.progesterone).toBe(10);
    expect(hormones.androgen).toBe(30);
  });

  test('predicts high sensitivity during menstrual', () => {
    const hormones = { estrogen: 20, progesterone: 10, androgen: 30 };
    const skinState = predictSkinState(hormones, 'menstrual');
    expect(skinState.sensitivity).toBeGreaterThan(7);
  });
});
```

### Integration Tests

```typescript
// __tests__/learningModel.integration.test.ts

describe('Learning Model Integration', () => {
  test('generates safe routine for menstrual phase', () => {
    const routine = generateDynamicRoutine({
      // ... menstrual phase input
    });

    expect(routine.morningIntensity).toBe('minimal');
    expect(routine.warnings.length).toBeGreaterThan(0);

    // Should not recommend retinoids during menstrual high sensitivity
    const hasRetinoid = routine.eveningRoutine.some(step =>
      step.activeIngredients.some(ing => ing.includes('Retinol'))
    );
    expect(hasRetinoid).toBe(false);
  });
});
```

## 6. Next Steps

1. ✅ Database schema created
2. ✅ Core services implemented
3. ⏳ Set up Supabase project
4. ⏳ Build API layer (`learningModelAPI.ts`)
5. ⏳ Create UI screens:
   - 7-day forecast card
   - Safety warnings modal
   - Feedback form
6. ⏳ Connect to existing screens
7. ⏳ Add unit tests
8. ⏳ Beta test with real users
9. ⏳ Monitor model performance
10. ⏳ Iterate based on feedback

## 7. Performance Monitoring

Track these metrics in production:

```typescript
// Track prediction accuracy
const accuracy = (1 - predictionError / 10) * 100;
// Log to analytics

// Track safety violations prevented
const violationsCount = safetyReport.violations.length;
// Log to analytics

// Track user satisfaction
const avgSatisfaction = feedbackHistory
  .filter(f => f.satisfactionRating)
  .reduce((sum, f) => sum + f.satisfactionRating!, 0) / feedbackHistory.length;
// Log to analytics
```

## Support

For questions or issues, refer to:
- [LEARNING_MODEL_ARCHITECTURE.md](./LEARNING_MODEL_ARCHITECTURE.md) - Full system diagram
- [Supabase schema](./supabase/learning-model-schema.sql) - Database structure
- Service files in `/src/services/` - Implementation details
