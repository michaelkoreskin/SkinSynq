import React, { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, Pressable, Animated, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFloatingTabBarHeight } from "../hooks/useFloatingTabBarHeight";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { useShelfStore } from "../state/shelfStore";
import { useIngredientConflicts } from "../hooks/useAppLogic";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import ConfettiCannon from "react-native-confetti-cannon";

import { AuraBackground } from "../components/ui";
import { ShelfProduct } from "../types";
import { getIngredientDisplayName } from "../utils/ingredientConflicts";

const { width } = Dimensions.get('window');

type TimeOfDay = "AM" | "PM";

export default function ChecklistRoutineScreen() {
  const navigation = useNavigation();
  const floatingTabBarHeight = useFloatingTabBarHeight();
  const profile = useUserStore((state) => state.profile);
  const products = useShelfStore((state) => state.products);
  const conflicts = useIngredientConflicts();

  // Determine AM/PM based on time
  const currentHour = new Date().getHours();
  const autoTimeOfDay: TimeOfDay = currentHour >= 5 && currentHour < 17 ? "AM" : "PM";

  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(autoTimeOfDay);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [showConfetti, setShowConfetti] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const confettiRef = useRef<any>(null);

  useEffect(() => {
    loadTodayProgress();
    loadStreak();
  }, [timeOfDay]);

  const loadTodayProgress = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const key = `routine-progress-${today}-${timeOfDay}`;
      const saved = await AsyncStorage.getItem(key);
      if (saved) {
        setCheckedItems(JSON.parse(saved));
      } else {
        setCheckedItems({});
      }
    } catch (error) {
      console.error("Error loading progress:", error);
    }
  };

  const loadStreak = async () => {
    try {
      const historyJson = await AsyncStorage.getItem("routine-completion-history");
      if (!historyJson) {
        setCurrentStreak(0);
        return;
      }

      const history: Record<string, boolean> = JSON.parse(historyJson);
      const dates = Object.keys(history).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

      let streak = 0;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      let checkDate = new Date(today);

      while (true) {
        const dateStr = checkDate.toISOString().split("T")[0];
        if (history[dateStr]) {
          streak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }

      setCurrentStreak(streak);
    } catch (error) {
      console.error("Error loading streak:", error);
    }
  };

  const saveTodayProgress = async (newCheckedItems: Record<string, boolean>) => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const key = `routine-progress-${today}-${timeOfDay}`;
      await AsyncStorage.setItem(key, JSON.stringify(newCheckedItems));
    } catch (error) {
      console.error("Error saving progress:", error);
    }
  };

  const toggleItem = async (productId: string) => {
    const newChecked = { ...checkedItems, [productId]: !checkedItems[productId] };
    setCheckedItems(newChecked);
    await saveTodayProgress(newChecked);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const markComplete = async () => {
    try {
      // Firework-style haptic feedback
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium), 100);
      setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light), 200);
      setTimeout(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success), 300);

      // Save completion
      const today = new Date().toISOString().split("T")[0];
      const historyJson = await AsyncStorage.getItem("routine-completion-history");
      const history: Record<string, boolean> = historyJson ? JSON.parse(historyJson) : {};
      history[today] = true;
      await AsyncStorage.setItem("routine-completion-history", JSON.stringify(history));

      // Trigger confetti
      setShowConfetti(true);
      confettiRef.current?.start();

      // Hide confetti after 3 seconds
      setTimeout(() => {
        setShowConfetti(false);
      }, 3000);

      // Reload streak
      await loadStreak();
      setCurrentStreak((prev) => prev + 1);
    } catch (error) {
      console.error("Error marking complete:", error);
    }
  };

  // Filter and organize products by step
  const organizeProducts = () => {
    const stepOrder: Record<string, number> = {
      cleanser: 1,
      treatment: 2,
      moisturizer: 3,
      spf: 4,
    };

    // Filter products for this time of day based on conflicts
    let relevantProducts = products;

    if (conflicts?.routineSeparation) {
      relevantProducts = products.filter((product) => {
        const hasAMActives = product.actives.some((active) =>
          conflicts.routineSeparation!.am.includes(active)
        );
        const hasPMActives = product.actives.some((active) =>
          conflicts.routineSeparation!.pm.includes(active)
        );

        if (timeOfDay === "AM") {
          return hasAMActives || (!hasAMActives && !hasPMActives);
        } else {
          return hasPMActives || (!hasAMActives && !hasPMActives);
        }
      });
    }

    // Sort by step order
    return relevantProducts.sort((a, b) => (stepOrder[a.step] || 99) - (stepOrder[b.step] || 99));
  };

  const routineProducts = organizeProducts();
  const allChecked = routineProducts.length > 0 && routineProducts.every((p) => checkedItems[p.id]);
  const checkedCount = routineProducts.filter((p) => checkedItems[p.id]).length;

  // Get step label
  const getStepLabel = (step: string) => {
    const labels: Record<string, string> = {
      cleanser: "Cleanser",
      treatment: "Treatment",
      moisturizer: "Moisturizer",
      spf: "SPF",
    };
    return labels[step] || step;
  };

  // Show conflict warning if there are conflicts
  const showConflictWarning = conflicts?.hasConflicts && conflicts.conflicts.length > 0;

  return (
    <AuraBackground variant="soft">
      <SafeAreaView className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: floatingTabBarHeight + 24 }}
        >
          {/* Header */}
          <View className="px-6 py-6">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-3xl font-bold text-[#013220]">Routine</Text>
              <Pressable
                onPress={() => (navigation as any).navigate("ProfileMenu")}
                className="p-2"
              >
                <Ionicons name="reorder-two-outline" size={24} color="#013220" />
              </Pressable>
            </View>
            <Text className="text-base text-black/60">
              Check off each step as you go
            </Text>
          </View>

          {/* AM/PM Toggle */}
          <View className="px-6 mb-6">
            <View className="flex-row bg-white rounded-2xl p-1 shadow-card">
              <Pressable
                onPress={() => setTimeOfDay("AM")}
                className={`flex-1 py-3 rounded-xl ${
                  timeOfDay === "AM" ? "bg-[#013220]" : ""
                }`}
              >
                <Text
                  className={`text-center font-semibold ${
                    timeOfDay === "AM" ? "text-white" : "text-black/60"
                  }`}
                >
                  ☀️ Morning
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setTimeOfDay("PM")}
                className={`flex-1 py-3 rounded-xl ${
                  timeOfDay === "PM" ? "bg-[#013220]" : ""
                }`}
              >
                <Text
                  className={`text-center font-semibold ${
                    timeOfDay === "PM" ? "text-white" : "text-black/60"
                  }`}
                >
                  🌙 Evening
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Conflict Warning (if exists) */}
          {showConflictWarning && (
            <View className="mx-6 mb-6 bg-[#FEF7F3] border border-[#f59e0b] rounded-2xl p-4">
              <View className="flex-row items-start">
                <Ionicons name="alert-circle" size={20} color="#f59e0b" />
                <View className="flex-1 ml-3">
                  <Text className="text-sm font-semibold text-[#013220] mb-1">
                    Ingredient Conflict Detected
                  </Text>
                  <Text className="text-sm text-black/80 leading-5">
                    {getIngredientDisplayName(conflicts.conflicts[0].ingredient1)} +{" "}
                    {getIngredientDisplayName(conflicts.conflicts[0].ingredient2)} should be
                    separated. We've auto-organized your routine.
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Routine Steps */}
          <View className="px-6 mb-6">
            {routineProducts.length === 0 ? (
              <View className="bg-white rounded-2xl p-8 items-center shadow-card">
                <Ionicons name="add-circle-outline" size={48} color="#b8b5b0" />
                <Text className="text-center font-semibold text-black mt-4 mb-2">
                  No products yet
                </Text>
                <Text className="text-center text-black/60 mb-4">
                  Add products to your shelf to build your routine
                </Text>
                <Pressable
                  onPress={() => (navigation as any).navigate("Shelf")}
                  className="bg-[#013220] rounded-xl py-3 px-6"
                >
                  <Text className="text-white font-semibold">Go to Shelf</Text>
                </Pressable>
              </View>
            ) : (
              <View className="bg-white rounded-2xl p-6 shadow-card">
                {/* Progress */}
                <View className="mb-4">
                  <View className="flex-row items-center justify-between mb-2">
                    <Text className="text-sm font-medium text-black/60">Progress</Text>
                    <Text className="text-sm font-semibold text-[#013220]">
                      {checkedCount}/{routineProducts.length}
                    </Text>
                  </View>
                  <View className="h-2 bg-black/5 rounded-full overflow-hidden">
                    <View
                      className="h-full bg-[#013220] rounded-full"
                      style={{
                        width: `${(checkedCount / routineProducts.length) * 100}%`,
                      }}
                    />
                  </View>
                </View>

                {/* Checklist */}
                <View className="space-y-3">
                  {routineProducts.map((product, index) => (
                    <Pressable
                      key={product.id}
                      onPress={() => toggleItem(product.id)}
                      className="flex-row items-center py-3 border-b border-black/5 last:border-b-0"
                    >
                      {/* Checkbox */}
                      <View
                        className={`w-6 h-6 rounded-full border-2 items-center justify-center mr-4 ${
                          checkedItems[product.id]
                            ? "bg-[#013220] border-[#013220]"
                            : "border-black/20"
                        }`}
                      >
                        {checkedItems[product.id] && (
                          <Ionicons name="checkmark" size={16} color="white" />
                        )}
                      </View>

                      {/* Product Info */}
                      <View className="flex-1">
                        <View className="flex-row items-center mb-1">
                          <Text className="text-xs font-medium text-black/40 uppercase tracking-wide mr-2">
                            {getStepLabel(product.step)}
                          </Text>
                          <View className="h-1 w-1 bg-black/20 rounded-full" />
                          <Text className="text-xs font-medium text-black/40 uppercase tracking-wide ml-2">
                            Step {index + 1}
                          </Text>
                        </View>
                        <Text
                          className={`text-base font-medium ${
                            checkedItems[product.id] ? "text-black/40 line-through" : "text-black"
                          }`}
                        >
                          {product.brand} {product.name}
                        </Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}
          </View>

          {/* Mark Complete Button */}
          {routineProducts.length > 0 && (
            <View className="px-6 mb-6">
              <Pressable
                onPress={markComplete}
                disabled={!allChecked}
                className={`rounded-2xl py-4 px-6 shadow-card ${
                  allChecked ? "bg-[#013220]" : "bg-black/10"
                }`}
              >
                <Text
                  className={`text-center font-bold text-base ${
                    allChecked ? "text-white" : "text-black/40"
                  }`}
                >
                  {allChecked ? "✓ Mark Routine Complete" : "Complete all steps first"}
                </Text>
              </Pressable>
            </View>
          )}

          {/* Streak Display */}
          {currentStreak > 0 && (
            <View className="px-6 mb-6">
              <View className="bg-[#F0FDF4] rounded-2xl p-4 flex-row items-center">
                <Text className="text-2xl mr-3">
                  {currentStreak >= 14 ? "🏆" : currentStreak >= 7 ? "🔥" : "⭐"}
                </Text>
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-[#013220]">
                    {currentStreak} Day Streak!
                  </Text>
                  <Text className="text-sm text-black/60">Keep it going</Text>
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Confetti Overlay */}
        {showConfetti && (
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}>
            <ConfettiCannon
              ref={confettiRef}
              count={200}
              origin={{ x: width / 2, y: 0 }}
              autoStart={false}
              fadeOut={true}
              fallSpeed={3000}
              explosionSpeed={350}
            />
          </View>
        )}
      </SafeAreaView>
    </AuraBackground>
  );
}
