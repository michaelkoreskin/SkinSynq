import React from "react";
import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { DropletIcon } from "../../components/ui/DropletIcon";

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-b from-blush-50 to-pearl-50">
      <View className="flex-1 px-6 justify-center items-center">
        {/* Logo/Brand */}
        <View className="items-center mb-12">
          <View className="flex-row items-center mb-4">
            <DropletIcon size="lg" color="blush" className="mr-3" />
            <DropletIcon size="md" color="pearl" className="mr-2" />
            <DropletIcon size="sm" color="blush" />
          </View>
          <Text className="text-5xl font-bold text-warm-800 mb-3">
            köre
          </Text>
          <Text className="text-xl text-warm-600 text-center font-medium">
            Hormone-synced skincare
          </Text>
        </View>

        {/* Welcome Message */}
        <View className="mb-12">
          <Text className="text-3xl font-bold text-warm-800 text-center mb-6">
            Welcome to your cycle-aware skincare journey
          </Text>
          <Text className="text-lg text-warm-600 text-center leading-7 font-medium">
            Köre helps you understand how your skin changes with your hormones, 
            so your skincare can change too. Get personalized routines that adapt 
            to your menstrual cycle.
          </Text>
        </View>

        {/* Features Preview */}
        <View className="mb-12 w-full">
          <View className="flex-row items-center mb-5">
            <View className="w-3 h-3 bg-blush-400 rounded-full mr-4" />
            <Text className="text-warm-700 font-semibold">Track your cycle phases</Text>
          </View>
          <View className="flex-row items-center mb-5">
            <View className="w-3 h-3 bg-blush-400 rounded-full mr-4" />
            <Text className="text-warm-700 font-semibold">Get phase-specific routines</Text>
          </View>
          <View className="flex-row items-center mb-5">
            <View className="w-3 h-3 bg-blush-400 rounded-full mr-4" />
            <Text className="text-warm-700 font-semibold">Log skin changes and moods</Text>
          </View>
          <View className="flex-row items-center">
            <View className="w-3 h-3 bg-blush-400 rounded-full mr-4" />
            <Text className="text-warm-700 font-semibold">Receive smart reminders</Text>
          </View>
        </View>

        {/* Get Started Button */}
        <Pressable
          onPress={() => navigation.navigate("SkinConcerns" as never)}
          className="bg-blush-400 rounded-xl px-8 py-5 w-full items-center active:bg-blush-500 shadow-card min-h-[56px]"
        >
          <Text className="text-white font-bold text-lg">
            Get Started
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}