import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showChevron?: boolean;
}

function MenuItem({ icon, title, subtitle, onPress, showChevron = true }: MenuItemProps) {
  return (
    <Pressable 
      onPress={onPress}
      className="flex-row items-center py-4 px-6 bg-white border-b border-stone-100"
    >
      <View className="w-8 h-8 rounded-full bg-stone-100 items-center justify-center mr-4">
        <Ionicons name={icon} size={18} color="#78716c" />
      </View>
      <View className="flex-1">
        <Text className="text-base font-medium text-stone-800">{title}</Text>
        {subtitle && (
          <Text className="text-sm text-stone-500 mt-1">{subtitle}</Text>
        )}
      </View>
      {showChevron && (
        <Ionicons name="chevron-forward" size={20} color="#a8a29e" />
      )}
    </Pressable>
  );
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <View className="mb-6">
      <Text className="text-sm font-semibold text-stone-500 uppercase tracking-wide px-6 mb-3">
        {title}
      </Text>
      <View className="bg-white rounded-xl overflow-hidden shadow-sm">
        {children}
      </View>
    </View>
  );
}

export default function ProfileMenuScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const profile = useUserStore((state) => state.profile);

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4">
          <Text className="text-2xl font-semibold text-stone-800">Menu</Text>
          <Pressable onPress={handleClose} className="p-2">
            <Ionicons name="close" size={24} color="#78716c" />
          </Pressable>
        </View>

        {/* Profile Info */}
        <View className="px-6 py-6 bg-white mx-6 rounded-xl mb-6 shadow-sm">
          <View className="flex-row items-center">
            <View className="w-16 h-16 rounded-full bg-blush-100 items-center justify-center mr-4">
              <Text className="text-2xl font-medium text-blush-600">
                {profile?.name ? profile.name.charAt(0).toUpperCase() : "U"}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="text-xl font-semibold text-stone-800">
                {profile?.name || "User"}
              </Text>
              <Text className="text-sm text-stone-500 mt-1">
                Cycle day {profile?.lastPeriodDate ? "tracking" : "not set"}
              </Text>
            </View>
          </View>
        </View>

        {/* Profile Settings */}
        <Section title="Profile">
          <MenuItem
            icon="person-outline"
            title="Profile Settings"
            subtitle="Name, email, and basic information"
            onPress={() => {}}
          />
          <MenuItem
            icon="medical-outline"
            title="Health Profile"
            subtitle="Cycle length, skin type, and health data"
            onPress={() => {}}
          />
          <MenuItem
            icon="shield-outline"
            title="Birth Control Usage"
            subtitle="Current method and settings"
            onPress={() => {}}
          />
        </Section>

        {/* Onboarding Data */}
        <Section title="Personal Information">
          <MenuItem
            icon="body-outline"
            title="Skin Type & Concerns"
            subtitle="Fitzpatrick type, sensitivity, and concerns"
            onPress={() => {}}
          />
          <MenuItem
            icon="sunny-outline"
            title="Goals & Preferences"
            subtitle="Skincare goals and product preferences"
            onPress={() => {}}
          />
          <MenuItem
            icon="warning-outline"
            title="Actives & Tolerance"
            subtitle="Ingredient tolerance and safety settings"
            onPress={() => {}}
          />
        </Section>

        {/* App Settings */}
        <Section title="App Settings">
          <MenuItem
            icon="notifications-outline"
            title="Reminders & Notifications"
            subtitle="Routine reminders and app notifications"
            onPress={() => {}}
          />
          <MenuItem
            icon="analytics-outline"
            title="Customize Tracking"
            subtitle="What to track and how often"
            onPress={() => {}}
          />
          <MenuItem
            icon="settings-outline"
            title="Settings"
            subtitle="App preferences and data management"
            onPress={() => {}}
          />
        </Section>

        {/* Support & Legal */}
        <Section title="Support & Legal">
          <MenuItem
            icon="help-circle-outline"
            title="Support"
            subtitle="Help center and contact support"
            onPress={() => {}}
          />
          <MenuItem
            icon="document-text-outline"
            title="Legal"
            subtitle="Privacy policy and terms of service"
            onPress={() => {}}
          />
          <MenuItem
            icon="share-outline"
            title="Share Options"
            subtitle="Share the app with friends"
            onPress={() => {}}
          />
        </Section>

        {/* Sign Out */}
        <View className="px-6 mt-4">
          <Pressable 
            onPress={() => {}}
            className="bg-red-50 rounded-xl py-4 items-center border border-red-100"
          >
            <Text className="text-red-600 font-medium">Sign Out</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}