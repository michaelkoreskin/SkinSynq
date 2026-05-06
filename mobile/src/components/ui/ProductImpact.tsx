import React, { useMemo } from "react";
import { View, Text, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { format, parseISO, subDays, isAfter, isBefore, differenceInDays } from "date-fns";
import { TrackingEntry, SkinCondition } from "../../types";

interface ProductImpactProps {
  entries: TrackingEntry[];
  products: Array<{
    id: string;
    name: string;
    brand: string;
    dateAdded: string;
    actives?: string[];
  }>;
}

interface ProductAnalysis {
  productId: string;
  productName: string;
  brand: string;
  dateAdded: string;
  daysTracked: number;
  beforeScore: number;
  afterScore: number;
  scoreDifference: number;
  impact: "positive" | "negative" | "neutral" | "insufficient_data";
  message: string;
  activeIngredient?: string;
}

// Calculate skin score from conditions (1-10 scale)
const calculateSkinScore = (conditions: SkinCondition[]): number => {
  if (!conditions || conditions.length === 0) return 7; // Neutral if no data

  const scores: Record<SkinCondition, number> = {
    clear: 10,
    oily: 7,
    dry: 6,
    sensitive: 5,
    breakout: 3,
    irritated: 2,
  };

  // Average score if multiple conditions
  const totalScore = conditions.reduce((sum, condition) => sum + scores[condition], 0);
  return Math.round(totalScore / conditions.length);
};

// Get average skin score for a date range
const getAverageSkinScore = (entries: TrackingEntry[], startDate: Date, endDate: Date): number => {
  const relevantEntries = entries.filter((entry) => {
    const entryDate = parseISO(entry.date);
    return isAfter(entryDate, startDate) && isBefore(entryDate, endDate);
  });

  if (relevantEntries.length === 0) return 0;

  const scores = relevantEntries.map((entry) => {
    const conditions = entry.skinConditions || (entry.skinCondition ? [entry.skinCondition] : []);
    return calculateSkinScore(conditions);
  });

  return Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
};

// Format active ingredient name for display
const formatActiveName = (actives?: string[]): string | undefined => {
  if (!actives || actives.length === 0) return undefined;

  const activeMap: Record<string, string> = {
    retinoid: "Retinoid",
    aha: "AHA",
    bha: "BHA",
    azelaic: "Azelaic Acid",
    niacinamide: "Niacinamide",
    bpo: "Benzoyl Peroxide",
    sulfur: "Sulfur",
    vitc: "Vitamin C",
    peptides: "Peptides",
    ceramides: "Ceramides",
    squalane: "Squalane",
    zinc_pca: "Zinc PCA",
    licorice: "Licorice Root",
  };

  return activeMap[actives[0]] || actives[0];
};

export function ProductImpact({ entries, products }: ProductImpactProps) {
  const productAnalyses = useMemo(() => {
    if (!products || products.length === 0) return [];

    const today = new Date();
    const analyses: ProductAnalysis[] = [];

    for (const product of products) {
      const addedDate = parseISO(product.dateAdded);
      const daysTracked = differenceInDays(today, addedDate);

      // Skip products added less than 7 days ago
      if (daysTracked < 7) continue;

      // Calculate "before" period: 7-14 days before product was added
      const beforeStartDate = subDays(addedDate, 14);
      const beforeEndDate = subDays(addedDate, 1);
      const beforeScore = getAverageSkinScore(entries, beforeStartDate, beforeEndDate);

      // Calculate "after" period: 7-21 days after product was added
      const afterStartDate = subDays(addedDate, 7);
      const afterEndDate = addedDate; // Use today or capped date
      const actualAfterEndDate = daysTracked >= 21 ? subDays(addedDate, 21) : today;
      const afterScore = getAverageSkinScore(entries, afterStartDate, actualAfterEndDate);

      // Need data for both periods
      if (beforeScore === 0 || afterScore === 0) {
        continue;
      }

      const scoreDifference = afterScore - beforeScore;
      let impact: ProductAnalysis["impact"] = "neutral";
      let message = "";

      const activeName = formatActiveName(product.actives);
      const productDisplayName = activeName || product.name;

      if (scoreDifference >= 2) {
        impact = "positive";
        message = `Your skin improved after starting ${productDisplayName} — this product works for you.`;
      } else if (scoreDifference <= -2) {
        impact = "negative";
        message = `Your skin worsened after starting ${productDisplayName} — consider adjusting usage or removing.`;
      } else if (Math.abs(scoreDifference) === 1) {
        if (scoreDifference > 0) {
          impact = "positive";
          message = `${productDisplayName} shows slight improvement — keep using to see more results.`;
        } else {
          impact = "neutral";
          message = `${productDisplayName} shows minimal impact so far — keep tracking for better insights.`;
        }
      } else {
        impact = "neutral";
        message = `${productDisplayName} hasn't shown significant impact yet — continue tracking.`;
      }

      analyses.push({
        productId: product.id,
        productName: product.name,
        brand: product.brand,
        dateAdded: product.dateAdded,
        daysTracked,
        beforeScore,
        afterScore,
        scoreDifference,
        impact,
        message,
        activeIngredient: activeName,
      });
    }

    // Sort: positive first, then negative, then neutral
    return analyses.sort((a, b) => {
      const order = { positive: 0, negative: 1, neutral: 2, insufficient_data: 3 };
      return order[a.impact] - order[b.impact];
    });
  }, [entries, products]);

  // Empty state
  if (!products || products.length === 0) {
    return (
      <View className="rounded-2xl p-6" style={{ backgroundColor: "rgba(1, 50, 32, 0.08)" }}>
        <View className="flex-row items-center mb-3">
          <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: "#013220" }}>
            <Ionicons name="sparkles" size={20} color="#FFFFF7" />
          </View>
          <Text className="text-lg font-semibold text-black">Product Impact</Text>
        </View>
        <Text className="text-sm text-black/60 leading-5">
          Add products to your shelf to track how they affect your skin over time. We'll analyze your skin data before and after starting each product.
        </Text>
      </View>
    );
  }

  if (productAnalyses.length === 0) {
    return (
      <View className="rounded-2xl p-6" style={{ backgroundColor: "rgba(1, 50, 32, 0.08)" }}>
        <View className="flex-row items-center mb-3">
          <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: "#013220" }}>
            <Ionicons name="sparkles" size={20} color="#FFFFF7" />
          </View>
          <Text className="text-lg font-semibold text-black">Product Impact</Text>
        </View>
        <Text className="text-sm text-black/60 leading-5">
          Keep tracking your skin daily! We need at least 7 days of data before and after adding a product to analyze its impact.
        </Text>
      </View>
    );
  }

  return (
    <View className="rounded-2xl p-6" style={{ backgroundColor: "rgba(1, 50, 32, 0.08)" }}>
      {/* Header */}
      <View className="flex-row items-center mb-4">
        <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: "#013220" }}>
          <Ionicons name="sparkles" size={20} color="#FFFFF7" />
        </View>
        <View className="flex-1">
          <Text className="text-lg font-semibold text-black">Product Impact</Text>
          <Text className="text-xs text-black/60 mt-0.5">
            How your products affect your skin
          </Text>
        </View>
      </View>

      {/* Product Impact Cards */}
      <View className="space-y-3">
        {productAnalyses.slice(0, 4).map((analysis, index) => {
          let iconColor = "#6b7280"; // gray
          let bgColor = "rgba(107, 114, 128, 0.1)"; // gray bg
          let iconName: keyof typeof Ionicons.glyphMap = "remove";

          if (analysis.impact === "positive") {
            iconColor = "#16a34a"; // green
            bgColor = "rgba(22, 163, 74, 0.1)";
            iconName = "trending-up";
          } else if (analysis.impact === "negative") {
            iconColor = "#dc2626"; // red
            bgColor = "rgba(220, 38, 38, 0.1)";
            iconName = "trending-down";
          }

          return (
            <View
              key={analysis.productId}
              className="rounded-xl p-4"
              style={{ backgroundColor: "#FFFFF7" }}
            >
              <View className="flex-row items-start">
                {/* Icon */}
                <View
                  className="w-8 h-8 rounded-full items-center justify-center mr-3 mt-0.5"
                  style={{ backgroundColor: bgColor }}
                >
                  <Ionicons name={iconName} size={16} color={iconColor} />
                </View>

                {/* Content */}
                <View className="flex-1">
                  <View className="flex-row items-center mb-1">
                    <Text className="text-sm font-semibold text-black">
                      {analysis.brand}
                    </Text>
                    {analysis.activeIngredient && (
                      <View className="ml-2 px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(1, 50, 32, 0.1)" }}>
                        <Text className="text-xs font-medium" style={{ color: "#013220" }}>
                          {analysis.activeIngredient}
                        </Text>
                      </View>
                    )}
                  </View>

                  <Text className="text-sm text-black/80 leading-5 mb-2">
                    {analysis.message}
                  </Text>

                  {/* Score Change */}
                  <View className="flex-row items-center">
                    <View className="flex-row items-center mr-4">
                      <Text className="text-xs text-black/60">Before: </Text>
                      <Text className="text-xs font-semibold text-black">{analysis.beforeScore}/10</Text>
                    </View>
                    <View className="flex-row items-center mr-4">
                      <Text className="text-xs text-black/60">After: </Text>
                      <Text className="text-xs font-semibold text-black">{analysis.afterScore}/10</Text>
                    </View>
                    <View className="flex-row items-center">
                      <Text className="text-xs text-black/60">Change: </Text>
                      <Text
                        className="text-xs font-bold"
                        style={{
                          color: analysis.scoreDifference > 0 ? "#16a34a" : analysis.scoreDifference < 0 ? "#dc2626" : "#6b7280",
                        }}
                      >
                        {analysis.scoreDifference > 0 ? "+" : ""}{analysis.scoreDifference}
                      </Text>
                    </View>
                  </View>

                  {/* Days tracked */}
                  <Text className="text-xs text-black/50 mt-2">
                    Added {format(parseISO(analysis.dateAdded), "MMM d")} • Tracking {analysis.daysTracked} days
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      {/* Show more products indicator */}
      {productAnalyses.length > 4 && (
        <Text className="text-xs text-black/60 text-center mt-3">
          Showing {Math.min(4, productAnalyses.length)} of {productAnalyses.length} products with trackable data
        </Text>
      )}
    </View>
  );
}
