import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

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
        subtitle: "A Time for Gentle Indulgence",
        emoji: "🌙",
        gradient: ["#f7ede8", "#fdf8f6"],
        color: "#7a8b7e",
        description: "Your skin craves tenderness now. This is nature's invitation to slow down and nurture.",
        insight: "Expected during this phase. Focus on barrier repair with ceramides & gentle oils.",
        keyFocus: [
          "Strengthen skin barrier",
          "Reduce inflammation", 
          "Gentle hydration",
          "Mindful self-care"
        ],
        luxuryAdvice: "This is a time for indulgence in barrier care—think ceramides, chamomile, and nourishing oils. Save the potent treatments for your Reset phase.",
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
        subtitle: "Your Skin's Renaissance",
        emoji: "🌱",
        gradient: ["#f2ebe2", "#fdfcfa"],
        color: "#ddb39c",
        description: "Rising estrogen transforms your skin into a canvas ready for transformation. This is your moment of renewal.",
        insight: "Your skin is resilient now. Embrace potent actives with confidence.",
        keyFocus: [
          "Introduce active ingredients",
          "Exfoliate dead skin cells",
          "Brighten and renew",
          "Build skin strength"
        ],
        luxuryAdvice: "Your skin is primed for transformation. This is the perfect time to introduce that vitamin C serum or gentle retinoid you've been considering. Think of it as your skin's personal training session.",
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
        subtitle: "Your Natural Luminosity Peak",
        emoji: "✨",
        gradient: ["#faf0c4", "#fdf9e7"],
        color: "#edc968",
        description: "Peak estrogen bestows you with that coveted inner glow. Your skin has never looked more luminous.",
        insight: "This is your skin at its absolute best. Protect and celebrate this natural radiance.",
        keyFocus: [
          "Maintain current routine",
          "Protect your glow",
          "Antioxidant defense",
          "Hydration support"
        ],
        luxuryAdvice: "Your skin is glowing from within—this is the time to let your natural beauty shine. Focus on protection and gentle maintenance rather than dramatic changes. Think antioxidant-rich serums and luxurious hydration.",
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
        subtitle: "Balanced Prevention & Care", 
        emoji: "🔥",
        gradient: ["#e8dcc8", "#f9f6f1"],
        color: "#c8967a",
        description: "Your skin requires thoughtful attention now. Progesterone brings changes that call for gentle, preventive care.",
        insight: "Increased oil production is natural. Focus on balance, not elimination.",
        keyFocus: [
          "Control excess oil",
          "Prevent breakouts",
          "Maintain hydration",
          "Gentle exfoliation"
        ],
        luxuryAdvice: "Your skin is preparing for renewal. This is the time for gentle oil control with niacinamide and weekly clay masks. Think of it as preparing a clean canvas for your next cycle's fresh start.",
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
      {/* Today's Insight - Magazine Style Editorial Card */}
      <View 
        className="bg-white rounded-3xl p-6 mb-6"
        style={{
          shadowColor: phaseData.color,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 6,
        }}
      >
        <View className="border-l-4 pl-4 mb-4" style={{ borderLeftColor: phaseData.color }}>
          <Text className="text-xs font-medium uppercase tracking-wider mb-1" style={{ color: phaseData.color }}>
            Today's Insight
          </Text>
          <Text className="aura-title-small mb-2">
            {phaseData.title}
          </Text>
          <Text className="text-base text-black/70 font-medium">
            {phaseData.subtitle}
          </Text>
        </View>
        
        <Text className="text-black leading-relaxed mb-4 text-base">
          {phaseData.description}
        </Text>

        {/* Italicized insight callout */}
        <View 
          className="bg-champagne-50 rounded-2xl p-4 mb-4"
          style={{
            borderLeftWidth: 3,
            borderLeftColor: phaseData.color,
          }}
        >
          <Text className="text-black leading-relaxed italic text-base">
            "{phaseData.insight}"
          </Text>
        </View>

        {/* Luxury advice in editorial style */}
        <View className="bg-white border border-champagne-200 rounded-2xl p-5">
          <View className="flex-row items-center mb-3">
            <Text className="text-2xl mr-3">{phaseData.emoji}</Text>
            <Text className="text-sm font-semibold uppercase tracking-wider" style={{ color: phaseData.color }}>
              Expert Advice
            </Text>
          </View>
          <Text className="text-black leading-relaxed text-base">
            {phaseData.luxuryAdvice}
          </Text>
        </View>
      </View>

      {/* Ingredients Guide - Editorial Style */}
      <View 
        className="bg-white rounded-3xl p-6 mb-6"
        style={{
          shadowColor: phaseData.color,
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.06,
          shadowRadius: 10,
          elevation: 4,
        }}
      >
        <View className="border-l-4 pl-4 mb-5" style={{ borderLeftColor: phaseData.color }}>
          <Text className="text-xs font-medium uppercase tracking-wider mb-1" style={{ color: phaseData.color }}>
            Ingredient Spotlight
          </Text>
          <Text className="aura-title-small">
            Your Phase-Perfect Actives
          </Text>
        </View>
        
        <View className="flex-row">
          <View className="flex-1 mr-3">
            <View className="bg-forest-50 rounded-2xl p-4 mb-3 border border-forest-100">
              <View className="flex-row items-center mb-3">
                <Ionicons name="checkmark-circle" size={18} color="#7a8b7e" />
                <Text className="font-semibold text-forest-800 ml-2">Embrace Now</Text>
              </View>
              {phaseData.ingredients.use.map((ingredient, index) => (
                <Text key={index} className="text-sm text-forest-700 mb-2 leading-relaxed">
                  <Text className="font-medium">•</Text> <Text className="italic">{ingredient}</Text>
                </Text>
              ))}
            </View>
          </View>
          
          <View className="flex-1 ml-3">
            <View className="bg-champagne-50 rounded-2xl p-4 mb-3 border border-champagne-200">
              <View className="flex-row items-center mb-3">
                <Ionicons name="pause-circle" size={18} color="#c8967a" />
                <Text className="font-semibold text-champagne-800 ml-2">Pause For Now</Text>
              </View>
              {phaseData.ingredients.avoid.map((ingredient, index) => (
                <Text key={index} className="text-sm text-champagne-700 mb-2 leading-relaxed">
                  <Text className="font-medium">•</Text> <Text className="italic">{ingredient}</Text>
                </Text>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* Personalized Goal Tips - Editorial Style */}
      {goalTips.length > 0 && (
        <View 
          className="bg-white rounded-3xl p-6 mb-6"
          style={{
            shadowColor: phaseData.color,
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.06,
            shadowRadius: 10,
            elevation: 4,
          }}
        >
          <View className="border-l-4 pl-4 mb-5" style={{ borderLeftColor: phaseData.color }}>
            <Text className="text-xs font-medium uppercase tracking-wider mb-1" style={{ color: phaseData.color }}>
              Personalized for You
            </Text>
            <Text className="aura-title-small">
              Your Goals This Phase
            </Text>
          </View>
          
          {goalTips.map((goalTip, index) => (
            <View key={index} className="bg-champagne-50 rounded-2xl p-5 mb-4 border border-champagne-100">
              <Text className="font-semibold text-black mb-3 capitalize text-base">
                {goalTip.goal.replace('_', ' ')}
              </Text>
              <Text className="text-black leading-relaxed italic">
                "{goalTip.tip}"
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