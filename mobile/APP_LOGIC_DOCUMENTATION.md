# Kore Skin Essentials - Complete App Logic Flow

## 🎯 Overview
This document explains how the comprehensive app logic system works in Kore Skin Essentials.

---

## 📊 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER DATA STORES                          │
├─────────────────────────────────────────────────────────────────┤
│  useUserStore       useTrackingStore      useShelfStore         │
│  └─ Last period    └─ Skin symptoms      └─ Product list       │
│  └─ Cycle length   └─ Daily tracking     └─ Active ingredients │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    CENTRAL ORCHESTRATOR                          │
│                  runAppLogic() Function                          │
│                  (/src/utils/appLogic.ts)                        │
├─────────────────────────────────────────────────────────────────┤
│  1. Calculate current cycle phase                               │
│  2. Determine routine intensity                                 │
│  3. Detect ingredient conflicts                                 │
│  4. Analyze symptom patterns                                    │
│  5. Generate warnings & recommendations                         │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                      REACT HOOK LAYER                            │
│                  useAppLogic() Hook                              │
│                 (/src/hooks/useAppLogic.ts)                      │
├─────────────────────────────────────────────────────────────────┤
│  • useAppLogic()              → Full logic result               │
│  • useCurrentPhase()          → Just phase info                 │
│  • useIngredientConflicts()   → Just conflicts                  │
│  • useSymptomInsights()       → Just insights                   │
│  • useShouldUseActivesToday() → Daily recommendations           │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                      UI COMPONENTS                               │
│  HomeScreen, RoutinesScreen, InsightsScreen, etc.              │
│  Display personalized recommendations to user                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 The Four Core Logic Flows

### 1️⃣ CYCLE → PHASE
**What it does:** Determines which hormonal phase you're in

**Input:**
- Last period date: `"2024-11-01"`
- Cycle length: `28` days

**Processing:**
```typescript
calculateCycleInfo(lastPeriodDate, cycleLength)
↓
Calculates: days since period → cycle day → phase
```

**Output:**
- Phase: `"menstrual"` | `"follicular"` | `"ovulatory"` | `"luteal"`
- Phase name: `"Reboot"` | `"Reset"` | `"Radiance"` | `"Rescue"`
- Cycle day: `15`
- Days until next phase: `2`

**Phase Breakdown:**
- **Days 1-5**: Reboot (Menstrual)
- **Days 6-13**: Reset (Follicular)
- **Days 14-16**: Radiance (Ovulatory)
- **Days 17-28**: Rescue (Luteal)

---

### 2️⃣ PHASE → ROUTINE INTENSITY
**What it does:** Adjusts active ingredient frequency based on current phase

**Input:**
- Current phase: `"luteal"` (Rescue)

**Processing:**
```typescript
getPhaseRoutineIntensity(phase)
↓
Returns frequency recommendations for each active type
```

**Output:**
```javascript
{
  retinoidFrequency: "every_other_night",
  ahaFrequency: "1x_weekly",
  bhaFrequency: "every_other_night",
  reasoning: "Rising progesterone increases oil production..."
}
```

**Frequency by Phase:**

| Phase      | Retinoids           | AHAs        | BHAs                |
|------------|---------------------|-------------|---------------------|
| Reboot     | 1x/week            | Avoid       | 1x/week            |
| Reset      | Every other night  | 2x/week     | Every other night  |
| Radiance   | Every other night  | 2x/week     | 2x/week            |
| Rescue     | Every other night  | 1x/week     | Every other night  |

---

### 3️⃣ SYMPTOMS LOGGED → INSIGHTS TRIGGERED
**What it does:** Analyzes tracking patterns and generates personalized insights

**Input:**
```javascript
trackingEntries: [
  { date: "2024-11-15", skinConditions: ["breakout"] },
  { date: "2024-11-16", skinConditions: ["breakout", "oily"] },
  { date: "2024-11-17", skinConditions: ["breakout"] },
  // ... more entries
]
```

**Processing:**
```typescript
analyzeSymptomPatterns(entries, getCurrentPhase)
↓
1. Groups symptoms by cycle phase
2. Identifies which phase has most occurrences
3. Generates phase-specific insight + recommendation
```

**Output:**
```javascript
[
  {
    symptom: "breakout",
    phase: "luteal",
    frequency: 8,
    insight: "Breakouts during Rescue (luteal phase) are very common...",
    recommendation: "Increase use of oil-controlling ingredients like BHA..."
  }
]
```

**Warning Triggers:**
- 3+ consecutive days of irritation → Stop all actives warning
- 3+ consecutive days of breakouts → Check for new product reactions

---

### 4️⃣ CONFLICTING INGREDIENTS → AUTO-SEPARATION
**What it does:** Detects incompatible ingredients and separates into AM/PM

**Input:**
```javascript
shelfProducts: [
  { actives: ["retinoid"] },
  { actives: ["aha"] },
  { actives: ["vitc"] }
]
```

**Processing:**
```typescript
detectConflicts(allActives)
↓
Checks every pair for known conflicts
↓
suggestRoutineSeparation(allActives)
↓
Applies smart separation rules
```

**Conflict Severity:**

| Severity | Conflicts                                    |
|----------|----------------------------------------------|
| High     | Retinoid + AHA/BHA/BPO                      |
| Medium   | AHA + BHA, AHA + Vitamin C, BHA + BPO       |
| Low      | Niacinamide + Vitamin C (usually safe)      |

**Separation Rules:**
```javascript
AM Routine:
- Vitamin C (antioxidant protection)
- BPO (prevents pillow bleaching)
- AHA/BHA (if retinoid in PM)

PM Routine:
- Retinoids (light-sensitive, must be PM)
- AHA/BHA (if no retinoid)
```

**Output:**
```javascript
{
  am: ["vitc"],
  pm: ["retinoid", "aha"],
  conflicts: [
    {
      ingredient1: "retinoid",
      ingredient2: "aha",
      severity: "high",
      reason: "Both increase cell turnover...",
      recommendation: "Use retinoid at night and AHA in the morning"
    }
  ]
}
```

---

## 💻 Code Examples

### Example 1: Basic Usage in a Screen
```tsx
import { useAppLogic } from '../hooks/useAppLogic';

function HomeScreen() {
  const logic = useAppLogic();

  if (!logic) {
    return <Text>Complete onboarding to see insights</Text>;
  }

  return (
    <View>
      <Text>You're in {logic.phaseName} phase</Text>
      <Text>Day {logic.cycleDay} of your cycle</Text>

      {logic.hasConflicts && (
        <Text>⚠️ Found {logic.ingredientConflicts.length} ingredient conflicts</Text>
      )}

      {logic.shouldShowWarning && (
        <Alert>{logic.warningMessage}</Alert>
      )}
    </View>
  );
}
```

### Example 2: Showing Today's Routine
```tsx
function TodaysRoutine() {
  const logic = useAppLogic();

  return (
    <View>
      <Text>Should I use actives today?</Text>

      <Text>Retinoid: {logic.shouldUseRetinoidToday ? '✅ Yes' : '❌ Not today'}</Text>
      <Text>AHA: {logic.shouldUseAHAToday ? '✅ Yes' : '❌ Not today'}</Text>
      <Text>BHA: {logic.shouldUseBHAToday ? '✅ Yes' : '❌ Not today'}</Text>
    </View>
  );
}
```

### Example 3: Displaying Insights
```tsx
function InsightsScreen() {
  const { insights } = useSymptomInsights();

  return (
    <ScrollView>
      {insights.map((insight, i) => (
        <Card key={i}>
          <Text>{insight.insight}</Text>
          <Text>💡 {insight.recommendation}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}
```

---

## 🧪 Testing the Logic

You can test the app logic directly in your code:

```typescript
import { runAppLogic } from '../utils/appLogic';

// Test data
const testTracking = [
  { id: '1', date: '2024-11-15', skinConditions: ['breakout'] },
  { id: '2', date: '2024-11-16', skinConditions: ['breakout'] },
];

const testProducts = [
  { id: '1', actives: ['retinoid'], step: 'treatment', ... },
  { id: '2', actives: ['aha'], step: 'treatment', ... },
];

// Run the logic
const result = runAppLogic(
  '2024-11-01', // Last period date
  28,           // Cycle length
  testTracking,
  testProducts
);

console.log(result.phaseName);        // "Radiance"
console.log(result.hasConflicts);     // true
console.log(result.symptomInsights);  // [...]
```

---

## 📁 File Reference

**Core Logic:**
- `/src/utils/appLogic.ts` - Main orchestrator (500+ lines)
- `/src/utils/cycleCalculations.ts` - Phase determination
- `/src/utils/routineIntensity.ts` - Active frequency rules
- `/src/utils/ingredientConflicts.ts` - Conflict detection
- `/src/utils/symptomInsights.ts` - Pattern analysis

**React Integration:**
- `/src/hooks/useAppLogic.ts` - Hooks for components

**Data Stores:**
- `/src/state/userStore.ts` - User profile & cycle data
- `/src/state/trackingStore.ts` - Daily tracking entries
- `/src/state/shelfStore.ts` - Product shelf
- `/src/state/cycleStore.ts` - Cycle state management

**Demo:**
- `/src/components/AppLogicDemo.tsx` - Full demo component

---

## 🎨 UI Integration Examples

The app logic can be used in any component:

1. **Home Screen**: Show current phase banner
2. **Routines Screen**: Display phase-appropriate products
3. **Insights Screen**: Show symptom correlations
4. **Track Screen**: Trigger warnings after logging
5. **Shelf Screen**: Highlight ingredient conflicts

---

## ✅ Implementation Checklist

- [✅] Cycle phase calculation (Reboot/Reset/Radiance/Rescue)
- [✅] Routine intensity adjustment by phase
- [✅] Ingredient conflict detection
- [✅] Automatic AM/PM separation
- [✅] Symptom pattern analysis
- [✅] Personalized insights generation
- [✅] Warning triggers for irritation
- [✅] Daily active recommendations
- [✅] React hooks for component integration
- [✅] Complete TypeScript types
- [✅] Documentation and examples

---

## 🚀 Next Steps

The comprehensive app logic system is now **fully implemented and ready to use**.

To integrate it into your UI:
1. Import `useAppLogic()` in any screen component
2. Access the logic results (phase, conflicts, insights, etc.)
3. Display the data with your beautiful UI components
4. Test with real user data

All the intelligence is working behind the scenes! 🎉
