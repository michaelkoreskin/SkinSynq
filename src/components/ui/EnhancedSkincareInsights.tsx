import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { CyclePhase, SkinGoal, SkinType } from "../../types";

interface EnhancedSkincareInsightsProps {
  phase: CyclePhase;
  skinType?: SkinType;
  skinGoals?: SkinGoal[];
  className?: string;
}

export function EnhancedSkincareInsights({ 
  phase, 
  skinType = "normal", 
  skinGoals = [], 
  className = "" 
}: EnhancedSkincareInsightsProps) {

  const getPhaseData = (currentPhase: CyclePhase) => {
    const phaseData = {
      menstrual: {
        title: "Reboot Phase",
        subtitle: "Gentle Care & Recovery",
        emoji: "🌙",
        gradient: ["#fef2f2", "#fce7f3"],
        color: "#dc2626",
        description: "Your skin is at its most sensitive. Hormones are low, making your skin barrier weaker.",
        keyFocus: [
          "Strengthen skin barrier",
          "Reduce inflammation", 
          "Gentle hydration",
          "Avoid harsh actives"
        ],
        ingredients: {
          use: ["Ceramides", "Niacinamide", "Hyaluronic Acid", "Squalane", "Chamomile"],
          avoid: ["Retinoids", "Strong AHAs", "High % Vitamin C", "Physical scrubs", "Fragrance"]
        },
        routine: {
          morning: ["Gentle cleanser", "Hydrating toner", "Barrier repair serum", "Rich moisturizer", "Gentle SPF"],
          evening: ["Oil cleanser", "Gentle cleanser", "Calming serum", "Night moisturizer", "Face oil (optional)"]
        }
      },
      follicular: {
        title: "Reset Phase", 
        subtitle: "Active Treatment Time",
        emoji: "🌱",
        gradient: ["#f0fdf4", "#dcfce7"],
        color: "#16a34a",
        description: "Rising estrogen makes your skin resilient. Perfect time for active ingredients and treatments.",
        keyFocus: [
          "Introduce active ingredients",
          "Exfoliate dead skin cells",
          "Brighten and renew",
          "Build skin strength"
        ],
        ingredients: {
          use: ["Retinoids", "AHA/BHA", "Vitamin C", "Peptides", "Bakuchiol"],
          avoid: ["Over-exfoliation", "Too many actives at once", "Harsh physical scrubs"]
        },
        routine: {
          morning: ["Gentle cleanser", "Vitamin C serum", "Hydrating moisturizer", "Broad-spectrum SPF"],
          evening: ["Double cleanse", "Active treatment", "Hydrating serum", "Night moisturizer"]
        }
      },
      ovulatory: {
        title: "Radiance Phase",
        subtitle: "Maintain Your Glow",
        emoji: "✨",
        gradient: ["#fffbeb", "#fef3c7"],
        color: "#f59e0b",
        description: "Peak estrogen gives you natural radiance. Your skin is at its strongest and most beautiful.",
        keyFocus: [
          "Maintain current routine",
          "Protect your glow",
          "Antioxidant defense",
          "Hydration support"
        ],
        ingredients: {
          use: ["Vitamin C", "Hyaluronic Acid", "Antioxidants", "Gentle actives", "Hydrating ingredients"],
          avoid: ["Major routine changes", "Harsh treatments", "Over-cleansing"]
        },
        routine: {
          morning: ["Gentle cleanser", "Antioxidant serum", "Hydrating moisturizer", "High SPF"],
          evening: ["Gentle cleanse", "Maintain actives", "Hydrating treatment", "Nourishing moisturizer"]
        }
      },
      luteal: {
        title: "Rescue Phase",
        subtitle: "Oil Control & Prevention", 
        emoji: "🔥",
        gradient: ["#faf5ff", "#f3e8ff"],
        color: "#7c3aed",
        description: "Progesterone increases oil production and sensitivity. Focus on prevention and balance.",
        keyFocus: [
          "Control excess oil",
          "Prevent breakouts",
          "Maintain hydration",
          "Gentle exfoliation"
        ],
        ingredients: {
          use: ["Niacinamide", "BHA", "Clay masks", "Zinc", "Light hydrators"],
          avoid: ["Heavy oils", "Over-drying products", "New harsh actives", "Comedogenic ingredients"]
        },
        routine: {
          morning: ["Gentle foaming cleanser", "Niacinamide serum", "Light moisturizer", "Non-comedogenic SPF"],
          evening: ["Double cleanse", "BHA treatment", "Hydrating serum", "Gel moisturizer"]
        }
      }
    };
    
    return phaseData[currentPhase];
  };

  const getSkinTypeAdjustments = (userSkinType: SkinType) => {
    const adjustments = {
      dry: {
        additions: ["Add face oil", "Use cream cleanser", "Extra hydrating layer"],
        modifications: ["Use richer moisturizer", "Gentle, non-foaming cleanser"]
      },
      oily: {
        additions: ["Oil-control serum", "Clay mask 2x/week"],
        modifications: ["Foaming cleanser", "Gel moisturizer", "Mattifying SPF"]
      },
      sensitive: {
        additions: ["Fragrance-free products", "Patch test new products"],
        modifications: ["Gentle, minimal ingredients", "Avoid essential oils"]
      },
      combination: {
        additions: ["Different products for T-zone", "Targeted treatments"],
        modifications: ["Gentle cleanser", "Lightweight moisturizer"]
      },
      normal: {
        additions: [],
        modifications: []
      }
    };
    
    return adjustments[userSkinType];
  };

  const getGoalSpecificTips = (goals: SkinGoal[], currentPhase: CyclePhase) => {
    const goalTips: Record<SkinGoal, Record<CyclePhase, string>> = {
      clear_breakouts: {
        menstrual: "Use gentle spot treatments. Avoid picking - skin heals slower now.",
        follicular: "Perfect time for BHA treatments and pore-clearing masks.",
        ovulatory: "Maintain clear skin with consistent gentle routine.",
        luteal: "Prevent breakouts with oil-control and targeted treatments."
      },
      more_glow: {
        menstrual: "Focus on hydration and barrier repair for healthy glow foundation.",
        follicular: "Use vitamin C and gentle exfoliation for radiance boost.",
        ovulatory: "Your natural glow is at its peak - protect and maintain it!",
        luteal: "Combat dullness with hydrating masks and gentle brightening."
      },
      even_tone: {
        menstrual: "Gentle ingredients only - let skin recover and heal.",
        follicular: "Great time for vitamin C and gentle AHA treatments.",
        ovulatory: "Maintain progress with antioxidants and sun protection.",
        luteal: "Focus on prevention - avoid new dark spots from breakouts."
      },
      calm_redness: {
        menstrual: "Use anti-inflammatory ingredients like niacinamide and chamomile.",
        follicular: "Gentle actives can help, but avoid over-irritation.",
        ovulatory: "Maintain calm skin with gentle, consistent routine.",
        luteal: "Hormonal sensitivity may increase redness - use soothing products."
      },
      hydrate_barrier: {
        menstrual: "Perfect time to focus on barrier repair with ceramides and oils.",
        follicular: "Build strong barrier foundation before introducing actives.",
        ovulatory: "Maintain healthy barrier with consistent hydration.",
        luteal: "Support barrier against hormonal stress with gentle hydrators."
      },
      oil_control: {
        menstrual: "Oil production is naturally lower - don't over-cleanse.",
        follicular: "Prepare for increased oil with gentle BHA treatments.",
        ovulatory: "Some oil is healthy for that natural glow.",
        luteal: "Peak oil control time - use niacinamide and clay masks."
      }
    };
    
    return goals.map(goal => ({
      goal,
      tip: goalTips[goal]?.[currentPhase] || "Focus on gentle, consistent care."
    }));
  };

  const phaseData = getPhaseData(phase);
  const skinTypeAdjustments = getSkinTypeAdjustments(skinType);
  const goalTips = getGoalSpecificTips(skinGoals, phase);

  return (
    <View className={className}>
      {/* Main Phase Insights Card */}
      <LinearGradient
        colors={phaseData.gradient as any}
        className="rounded-3xl p-6 mb-4 shadow-card"
      >
        <View className="flex-row items-center mb-4">
          <Text className="text-4xl mr-4">{phaseData.emoji}</Text>
          <View className="flex-1">
            <Text className="text-2xl font-bold text-black mb-1">
              {phaseData.title}
            </Text>
            <Text className="text-base text-black/70">
              {phaseData.subtitle}
            </Text>
          </View>
        </View>
        
        <Text className="text-black leading-relaxed mb-4">
          {phaseData.description}
        </Text>

        <View className="bg-white/60 rounded-2xl p-4">
          <Text className="font-bold text-black mb-3">Key Focus Areas:</Text>
          <View className="flex-row flex-wrap">
            {phaseData.keyFocus.map((focus, index) => (
              <View key={index} className="bg-white/80 rounded-full px-3 py-1 mr-2 mb-2">
                <Text className="text-xs font-medium text-black">{focus}</Text>
              </View>
            ))}
          </View>
        </View>
      </LinearGradient>

      {/* Ingredients Guide */}
      <View className="bg-white rounded-3xl p-6 mb-4 shadow-card">
        <View className="flex-row items-center mb-4">
          <Ionicons name="flask" size={24} color={phaseData.color} />
          <Text className="text-xl font-bold text-black ml-3">Ingredient Guide</Text>
        </View>
        
        <View className="flex-row">
          <View className="flex-1 mr-2">
            <View className="bg-green-50 rounded-2xl p-4 mb-3">
              <View className="flex-row items-center mb-2">
                <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                <Text className="font-bold text-green-800 ml-2">Use Now</Text>
              </View>
              {phaseData.ingredients.use.map((ingredient, index) => (
                <Text key={index} className="text-sm text-green-700 mb-1">
                  • {ingredient}
                </Text>
              ))}
            </View>
          </View>
          
          <View className="flex-1 ml-2">
            <View className="bg-red-50 rounded-2xl p-4 mb-3">
              <View className="flex-row items-center mb-2">
                <Ionicons name="close-circle" size={16} color="#ef4444" />
                <Text className="font-bold text-red-800 ml-2">Avoid Now</Text>
              </View>
              {phaseData.ingredients.avoid.map((ingredient, index) => (
                <Text key={index} className="text-sm text-red-700 mb-1">
                  • {ingredient}
                </Text>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* Personalized Goal Tips */}
      {goalTips.length > 0 && (
        <View className="bg-white rounded-3xl p-6 mb-4 shadow-card">
          <View className="flex-row items-center mb-4">
            <Ionicons name="flag" size={24} color={phaseData.color} />
            <Text className="text-xl font-bold text-black ml-3">Your Goals This Phase</Text>
          </View>
          
          {goalTips.map((goalTip, index) => (
            <View key={index} className="bg-blush-50 rounded-2xl p-4 mb-3">
              <Text className="font-bold text-black mb-2 capitalize">
                {goalTip.goal.replace('_', ' ')}
              </Text>
              <Text className="text-sm text-black leading-relaxed">
                {goalTip.tip}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Routine Recommendations */}
      <View className="bg-white rounded-3xl p-6 shadow-card">
        <View className="flex-row items-center mb-4">
          <Ionicons name="time" size={24} color={phaseData.color} />
          <Text className="text-xl font-bold text-black ml-3">Recommended Routine</Text>
        </View>
        
        <View className="flex-row">
          <View className="flex-1 mr-2">
            <View className="bg-yellow-50 rounded-2xl p-4">
              <Text className="font-bold text-yellow-800 mb-3">☀️ Morning</Text>
              {phaseData.routine.morning.map((step, index) => (
                <Text key={index} className="text-sm text-yellow-700 mb-1">
                  {index + 1}. {step}
                </Text>
              ))}
            </View>
          </View>
          
          <View className="flex-1 ml-2">
            <View className="bg-purple-50 rounded-2xl p-4">
              <Text className="font-bold text-purple-800 mb-3">🌙 Evening</Text>
              {phaseData.routine.evening.map((step, index) => (
                <Text key={index} className="text-sm text-purple-700 mb-1">
                  {index + 1}. {step}
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* Skin Type Adjustments */}
        {(skinTypeAdjustments.additions.length > 0 || skinTypeAdjustments.modifications.length > 0) && (
          <View className="bg-stone-50 rounded-2xl p-4 mt-4">
            <Text className="font-bold text-black mb-2">
              For {skinType} skin:
            </Text>
            {skinTypeAdjustments.additions.map((addition, index) => (
              <Text key={index} className="text-sm text-black/70 mb-1">
                + {addition}
              </Text>
            ))}
            {skinTypeAdjustments.modifications.map((modification, index) => (
              <Text key={index} className="text-sm text-black/70 mb-1">
                → {modification}
              </Text>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}