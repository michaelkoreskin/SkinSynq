import React from "react";
import { View, Text, ScrollView, Pressable, Linking, Alert } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const supportTopics = [
  {
    id: "getting_started",
    icon: "rocket-outline",
    title: "Getting Started",
    description: "Learn the basics of Köre",
  },
  {
    id: "cycle_tracking",
    icon: "calendar-outline",
    title: "Cycle Tracking",
    description: "How to track your cycle",
  },
  {
    id: "routines",
    icon: "list-outline",
    title: "Routines & Products",
    description: "Managing your skincare routine",
  },
  {
    id: "recommendations",
    icon: "bulb-outline",
    title: "Recommendations",
    description: "How we personalize for you",
  },
];

export default function SupportScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleContactSupport = () => {
    Linking.openURL("mailto:support@kore.app");
  };

  const handleFAQ = () => {
    Alert.alert("FAQ", "Frequently asked questions coming soon");
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <Pressable onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#78716c" />
          </Pressable>
          <Text className="text-lg font-semibold text-black">Support</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Quick Actions */}
          <View className="flex-row gap-3 mb-6">
            <Pressable
              onPress={handleContactSupport}
              className="flex-1 bg-aura-600 rounded-xl p-4 items-center"
            >
              <Ionicons name="mail-outline" size={24} color="white" className="mb-2" />
              <Text className="text-white font-semibold text-sm mt-2">Email Us</Text>
            </Pressable>
            
            <Pressable
              onPress={handleFAQ}
              className="flex-1 bg-white border border-stone-200 rounded-xl p-4 items-center"
            >
              <Ionicons name="help-circle-outline" size={24} color="#a855f7" className="mb-2" />
              <Text className="text-aura-600 font-semibold text-sm mt-2">View FAQ</Text>
            </Pressable>
          </View>

          {/* Help Topics */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Help Topics
          </Text>

          {supportTopics.map((topic) => (
            <Pressable
              key={topic.id}
              onPress={() => Alert.alert(topic.title, "Help article coming soon")}
              className="bg-white rounded-xl p-4 mb-3 flex-row items-center"
            >
              <View className="w-10 h-10 rounded-full bg-aura-50 items-center justify-center mr-4">
                <Ionicons name={topic.icon as any} size={20} color="#a855f7" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-black">{topic.title}</Text>
                <Text className="text-sm text-stone-600 mt-1">{topic.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#a8a29e" />
            </Pressable>
          ))}

          {/* Contact Info */}
          <View className="bg-aura-50 border border-aura-100 rounded-xl p-4 mt-6">
            <Text className="text-sm font-semibold text-aura-900 mb-2">
              Need More Help?
            </Text>
            <Text className="text-sm text-aura-700 mb-3">
              Our support team is here to help you get the most out of Köre.
            </Text>
            <Text className="text-xs text-aura-600">
              Response time: Usually within 24 hours
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
