import React from "react";
import { View, Text, ScrollView, Pressable, Alert, Image } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { useCycleStore } from "../state/cycleStore";
import { useRoutineStore } from "../state/routineStore";
import { useTrackingStore } from "../state/trackingStore";
import { useShelfStore } from "../state/shelfStore";
import { useSettingsStore } from "../state/settingsStore";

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
        <Text className="text-base font-medium text-black">{title}</Text>
        {subtitle && (
          <Text className="text-sm text-black mt-1">{subtitle}</Text>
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
      <Text className="text-sm font-semibold text-black uppercase tracking-wide px-6 mb-3">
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
  const resetProfile = useUserStore((state) => state.resetProfile);
  const resetCycleData = useCycleStore((state) => state.resetCycleData);
  const resetRoutines = useRoutineStore((state) => state.resetRoutines);
  const resetEntries = useTrackingStore((state) => state.resetEntries);
  const clearShelf = useShelfStore((state) => state.clearShelf);

  const handleClose = () => {
    navigation.goBack();
  };

  const handleSignOut = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out? All your data will be cleared.",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: async () => {
            // Reset all stores
            resetProfile();
            resetCycleData();
            resetRoutines();
            resetEntries();
            clearShelf();

            // Clear AsyncStorage completely to reset isFirstLaunch
            const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
            await AsyncStorage.clear();

            // Navigate directly to the questionnaire, skipping the intro carousel
            // Since this is a returning user, they don't need to see the intro again
            navigation.reset({
              index: 0,
              routes: [
                { name: 'Onboarding' as never },
              ],
            });

            // After navigation, immediately navigate to the first questionnaire screen
            setTimeout(() => {
              (navigation as any).navigate('SkinConcerns');
            }, 100);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4">
          <Text className="text-2xl font-semibold text-black">Menu</Text>
          <Pressable onPress={handleClose} className="p-2">
            <Ionicons name="close" size={24} color="#78716c" />
          </Pressable>
        </View>

        {/* Profile Info */}
        <View className="px-6 py-6 bg-white mx-6 rounded-xl mb-6 shadow-sm">
          <View className="flex-row items-center">
            {profile?.photoUri ? (
              <Image
                source={{ uri: profile.photoUri }}
                className="w-16 h-16 rounded-full mr-4"
              />
            ) : (
              <View className="w-16 h-16 rounded-full bg-blush-100 items-center justify-center mr-4">
                <Text className="text-2xl font-medium text-black">
                  {profile?.name ? profile.name.charAt(0).toUpperCase() : "K"}
                </Text>
              </View>
            )}
            <View className="flex-1">
              <Text className="text-xl font-semibold text-black">
                {profile?.name || "Köre Profile"}
              </Text>
              <Text className="text-sm text-stone-600 mt-1">
                {profile?.lastPeriodDate ? "Cycle tracking active" : "Set up your cycle"}
              </Text>
            </View>
            <Pressable onPress={() => (navigation as any).navigate("ProfileSettings")}>
              <Ionicons name="create-outline" size={20} color="#a855f7" />
            </Pressable>
          </View>
        </View>

        {/* Profile Settings */}
        <Section title="Profile">
          <MenuItem
            icon="person-outline"
            title="Profile Settings"
            subtitle="Name, email, and basic information"
            onPress={() => (navigation as any).navigate("ProfileSettings")}
          />
          <MenuItem
            icon="medical-outline"
            title="Health Profile"
            subtitle="Cycle length, skin type, and health data"
            onPress={() => (navigation as any).navigate("HealthProfile")}
          />
          <MenuItem
            icon="shield-outline"
            title="Birth Control Usage"
            subtitle="Current method and settings"
            onPress={() => (navigation as any).navigate("BirthControl")}
          />
        </Section>

        {/* Onboarding Data */}
        <Section title="Personal Information">
          <MenuItem
            icon="body-outline"
            title="Skin Type & Concerns"
            subtitle="Fitzpatrick type, sensitivity, and concerns"
            onPress={() => (navigation as any).navigate("SkinTypeConcerns")}
          />
          <MenuItem
            icon="sunny-outline"
            title="Goals & Preferences"
            subtitle="Skincare goals and product preferences"
            onPress={() => (navigation as any).navigate("GoalsPreferences")}
          />
          <MenuItem
            icon="warning-outline"
            title="Actives & Tolerance"
            subtitle="Ingredient tolerance and safety settings"
            onPress={() => (navigation as any).navigate("ActivesTolerance")}
          />
        </Section>

        {/* App Settings */}
        <Section title="App Settings">
          <MenuItem
            icon="notifications-outline"
            title="Reminders & Notifications"
            subtitle="Routine reminders and app notifications"
            onPress={() => (navigation as any).navigate("NotificationSettings")}
          />
          <MenuItem
            icon="analytics-outline"
            title="Customize Tracking"
            subtitle="What to track and how often"
            onPress={() => (navigation as any).navigate("CustomizeTracking")}
          />
          <MenuItem
            icon="settings-outline"
            title="Settings"
            subtitle="App preferences and data management"
            onPress={() => (navigation as any).navigate("Settings")}
          />
        </Section>

        {/* Support & Legal */}
        <Section title="Support & Legal">
          <MenuItem
            icon="help-circle-outline"
            title="Support"
            subtitle="Help center and contact support"
            onPress={() => (navigation as any).navigate("Support")}
          />
          <MenuItem
            icon="document-text-outline"
            title="Legal"
            subtitle="Privacy policy and terms of service"
            onPress={() => (navigation as any).navigate("Legal")}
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
            onPress={handleSignOut}
            className="bg-red-50 rounded-xl py-4 items-center border border-red-100 active:bg-red-100"
          >
            <View className="flex-row items-center">
              <Ionicons name="log-out-outline" size={20} color="#dc2626" />
              <Text className="text-red-600 font-semibold text-base ml-2">Sign Out</Text>
            </View>
          </Pressable>
        </View>
        
        {/* App Version */}
        <View className="items-center mt-6 mb-4">
          <Text className="text-xs text-stone-400">
            Köre v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}