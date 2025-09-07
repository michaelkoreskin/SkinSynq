import React from "react";
import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { DropletIcon } from "../../components/ui/DropletIcon";
import { AuraBackground, SparkleIcon } from "../../components/ui";

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <AuraBackground variant="main">
      <SafeAreaView className="flex-1">
        <View className="flex-1 px-6 justify-center items-center">
          {/* Logo/Brand */}
          <View className="items-center mb-12">
            <View className="flex-row items-center mb-4">
            <DropletIcon size="lg" color="blush" className="mr-3" />
            <DropletIcon size="md" color="pearl" className="mr-2" />
            <DropletIcon size="sm" color="blush" />
            </View>
            <Text className="aura-title-large mb-3">
              köre
            </Text>
            <Text className="aura-subtitle-large text-center">
              Hormone-synced skincare
            </Text>
          </View>

        {/* Welcome Message */}
        <View className="mb-12">
          <Text className="aura-title text-center mb-6">
            Welcome to your cycle-aware skincare journey
          </Text>
          <Text className="aura-subtitle text-center">
            Köre helps you understand how your skin changes with your hormones, 
            so your skincare can change too. Get personalized routines that adapt 
            to your menstrual cycle.
          </Text>
        </View>

        {/* Features Preview */}
        <View className="mb-12 w-full">
          <View className="flex-row items-center mb-5">
            <SparkleIcon size={12} color="#f472b6" className="mr-4" />
            <Text className="aura-body font-semibold">Track your cycle phases</Text>
          </View>
          <View className="flex-row items-center mb-5">
            <SparkleIcon size={12} color="#f472b6" className="mr-4" />
            <Text className="aura-body font-semibold">Get phase-specific routines</Text>
          </View>
          <View className="flex-row items-center mb-5">
            <SparkleIcon size={12} color="#f472b6" className="mr-4" />
            <Text className="aura-body font-semibold">Log skin changes and moods</Text>
          </View>
          <View className="flex-row items-center">
            <SparkleIcon size={12} color="#f472b6" className="mr-4" />
            <Text className="aura-body font-semibold">Receive smart reminders</Text>
          </View>
          <View className="flex-row items-center mb-5">
            <View className="w-3 h-3 bg-aura-400 rounded-full mr-4" />
            <Text className="text-mystic-700 font-semibold">Get phase-specific routines</Text>
          </View>
          <View className="flex-row items-center mb-5">
            <View className="w-3 h-3 bg-aura-400 rounded-full mr-4" />
            <Text className="text-mystic-700 font-semibold">Log skin changes and moods</Text>
          </View>
          <View className="flex-row items-center">
            <View className="w-3 h-3 bg-aura-400 rounded-full mr-4" />
            <Text className="text-mystic-700 font-semibold">Receive smart reminders</Text>
          </View>
        </View>

        {/* Get Started Button */}
        <Pressable
          onPress={() => navigation.navigate("SkinConcerns" as never)}
          className="aura-button w-full min-h-[56px]"
        >
          <Text className="text-white font-bold text-lg">
            Get Started
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
    </AuraBackground>
  );
}