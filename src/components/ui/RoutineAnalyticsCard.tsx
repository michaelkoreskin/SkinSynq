import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ShelfProduct, SkinConcern } from "../../types";
import { analyzeRoutineEffectiveness, getProductRecommendations } from "../../utils/productCompatibility";

interface RoutineAnalyticsCardProps {
  products: ShelfProduct[];
  skinConcerns: SkinConcern[];
  skinType: string;
  className?: string;
}

export function RoutineAnalyticsCard({ 
  products, 
  skinConcerns, 
  skinType,
  className = ""
}: RoutineAnalyticsCardProps) {
  const analysis = analyzeRoutineEffectiveness(products, skinConcerns);
  const recommendations = getProductRecommendations(skinConcerns, skinType, products);

  return (
    <View style={{ backgroundColor: 'rgba(1, 50, 32, 0.25)', borderRadius: 16, padding: 32, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <Ionicons name="analytics-outline" size={24} color="#7c3aed" />
          <Text style={{ fontSize: 24, color: '#292524', marginLeft: 16, fontFamily: 'HelveticaNeue-Light', fontWeight: '300', lineHeight: 28, letterSpacing: -0.5 }}>
            Routine Harmony
          </Text>
        </View>
        <View style={{
          paddingHorizontal: 16,
          paddingVertical: 8,
          borderRadius: 20,
          backgroundColor: analysis.effectiveness >= 80 ? 'rgba(122, 149, 132, 0.15)' : analysis.effectiveness >= 60 ? 'rgba(196, 164, 132, 0.15)' : 'rgba(212, 99, 58, 0.15)'
        }}>
          <Text style={{
            fontWeight: 'bold',
            color: analysis.effectiveness >= 80 ? '#7a9584' : analysis.effectiveness >= 60 ? '#c4a484' : '#d4633a',
            fontFamily: 'HelveticaNeue-Light'
          }}>
            {Math.round(analysis.effectiveness)}%
          </Text>
        </View>
      </View>

      {/* Strengths */}
      {analysis.strengths.length > 0 && (
        <View style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Ionicons name="checkmark-circle" size={16} color="#7a9584" />
            <Text style={{ fontWeight: '600', color: '#000', marginLeft: 8, fontFamily: 'HelveticaNeue-Light' }}>What's Working Beautifully</Text>
          </View>
          {analysis.strengths.map((strength, index) => (
            <View key={index} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <View style={{ width: 6, height: 6, backgroundColor: '#7a9584', borderRadius: 3, marginRight: 12 }} />
              <Text style={{ color: '#000', fontSize: 14, flex: 1, lineHeight: 20 }}>
                {strength}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Gaps */}
      {analysis.gaps.length > 0 && (
        <View style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Ionicons name="alert-circle" size={16} color="#c4a484" />
            <Text style={{ fontWeight: '600', color: '#000', marginLeft: 8, fontFamily: 'HelveticaNeue-Light' }}>Room to Flourish</Text>
          </View>
          {analysis.gaps.map((gap, index) => (
            <View key={index} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <View style={{ width: 6, height: 6, backgroundColor: '#c4a484', borderRadius: 3, marginRight: 12 }} />
              <Text style={{ color: '#000', fontSize: 14, flex: 1, lineHeight: 20 }}>
                {gap}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Missing Products */}
      {recommendations.missing.length > 0 && (
        <View style={{ backgroundColor: 'rgba(1, 50, 32, 0.15)', borderRadius: 12, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 2 }}>
          <Text style={{ fontWeight: '600', color: '#000', marginBottom: 12, fontFamily: 'HelveticaNeue-Light' }}>
            Potential Additions:
          </Text>
          {recommendations.missing.map((missing, index) => (
            <View key={index} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <Ionicons name="add-circle-outline" size={16} color="#e07a5f" />
              <Text style={{ color: '#000', fontSize: 14, marginLeft: 8, flex: 1, lineHeight: 20 }}>
                {missing}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}