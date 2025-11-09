import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, TextInput, Alert, Image, Platform } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import { useUserStore } from "../state/userStore";

export default function ProfileSettingsScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { profile, updateProfile } = useUserStore();

  const [name, setName] = useState(profile?.name || "");
  const [photoUri, setPhotoUri] = useState(profile?.photoUri || "");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState<Date | undefined>(undefined);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [location, setLocation] = useState("");
  const [hasChanges, setHasChanges] = useState(false);

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Please grant camera roll permissions to change your photo.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
      setHasChanges(true);
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }

    if (selectedDate) {
      setDateOfBirth(selectedDate);
      setHasChanges(true);
      if (Platform.OS === "ios") {
        setShowDatePicker(false);
      }
    }
  };

  const handleSave = () => {
    // Save profile updates
    updateProfile({
      name: name.trim() || undefined,
      photoUri: photoUri || undefined,
    });
    Alert.alert("Success", "Your profile has been updated");
    setHasChanges(false);
    navigation.goBack();
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <Pressable onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#78716c" />
          </Pressable>
          <Text className="text-lg font-semibold text-black">Profile Settings</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Profile Picture */}
          <View className="items-center mb-8">
            {photoUri ? (
              <Image
                source={{ uri: photoUri }}
                className="w-24 h-24 rounded-full mb-4"
              />
            ) : (
              <View className="w-24 h-24 rounded-full bg-blush-100 items-center justify-center mb-4">
                <Text className="text-4xl font-medium text-black">
                  {name ? name.charAt(0).toUpperCase() : "K"}
                </Text>
              </View>
            )}
            <Pressable className="py-2" onPress={handlePickImage}>
              <Text className="text-aura-600 font-medium">Change Photo</Text>
            </Pressable>
          </View>

          {/* Basic Information Section */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Basic Information
          </Text>

          {/* Name */}
          <View className="mb-4">
            <Text className="text-sm font-semibold text-black mb-2">Full Name</Text>
            <TextInput
              value={name}
              onChangeText={(text) => {
                setName(text);
                setHasChanges(true);
              }}
              placeholder="Enter your name"
              placeholderTextColor="#9ca3af"
              autoCapitalize="words"
              className="bg-white border border-stone-200 rounded-xl px-4 py-3 text-base text-black"
            />
          </View>

          {/* Email */}
          <View className="mb-4">
            <Text className="text-sm font-semibold text-black mb-2">Email Address</Text>
            <TextInput
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setHasChanges(true);
              }}
              placeholder="email@example.com"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              className="bg-white border border-stone-200 rounded-xl px-4 py-3 text-base text-black"
            />
          </View>

          {/* Date of Birth */}
          <View className="mb-4">
            <Text className="text-sm font-semibold text-black mb-2">Date of Birth</Text>
            <Pressable
              onPress={() => setShowDatePicker(true)}
              className="bg-white border border-stone-200 rounded-xl px-4 py-3 flex-row items-center justify-between"
            >
              <Text className={dateOfBirth ? "text-base text-black" : "text-base text-stone-400"}>
                {dateOfBirth ? format(dateOfBirth, "MMMM d, yyyy") : "Select your date of birth"}
              </Text>
              <Ionicons name="calendar-outline" size={20} color="#78716c" />
            </Pressable>
          </View>

          {/* Date Picker */}
          {showDatePicker && (
            <View className="bg-white rounded-xl p-4 mb-4 border border-stone-200">
              <DateTimePicker
                value={dateOfBirth || new Date(2000, 0, 1)}
                mode="date"
                display="spinner"
                onChange={handleDateChange}
                maximumDate={new Date()}
                minimumDate={new Date(1900, 0, 1)}
                textColor="#000000"
                style={{ backgroundColor: "white" }}
              />
              <Pressable
                onPress={() => setShowDatePicker(false)}
                className="bg-green-500 rounded-full py-3 items-center mt-2"
              >
                <Text className="font-semibold text-black">Done</Text>
              </Pressable>
            </View>
          )}

          {/* Location */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-black mb-2">Location (Optional)</Text>
            <TextInput
              value={location}
              onChangeText={(text) => {
                setLocation(text);
                setHasChanges(true);
              }}
              placeholder="City, Country"
              placeholderTextColor="#9ca3af"
              autoCapitalize="words"
              className="bg-white border border-stone-200 rounded-xl px-4 py-3 text-base text-black"
            />
            <Text className="text-xs text-stone-500 mt-2 px-1">
              Helps us provide weather-based skincare recommendations
            </Text>
          </View>

          {/* Account Info */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4 mt-2">
            Account Information
          </Text>
          <View className="bg-white rounded-xl p-4 mb-6">
            <View className="flex-row justify-between py-2 border-b border-stone-100">
              <Text className="text-sm text-stone-600">Member Since</Text>
              <Text className="text-sm text-black font-medium">January 2025</Text>
            </View>
            <View className="flex-row justify-between py-2 border-b border-stone-100">
              <Text className="text-sm text-stone-600">Account Type</Text>
              <Text className="text-sm text-black font-medium">Free</Text>
            </View>
            <View className="flex-row justify-between py-2">
              <Text className="text-sm text-stone-600">Data Stored</Text>
              <Text className="text-sm text-black font-medium">Locally</Text>
            </View>
          </View>

          {/* Danger Zone */}
          <Text className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-4">
            Danger Zone
          </Text>
          <View className="bg-red-50 border border-red-100 rounded-xl p-4 mb-6">
            <Pressable 
              onPress={() => Alert.alert(
                "Delete Account",
                "Are you sure you want to delete your account? This action cannot be undone.",
                [
                  { text: "Cancel", style: "cancel" },
                  { text: "Delete", style: "destructive" }
                ]
              )}
              className="flex-row items-center justify-between"
            >
              <View className="flex-1">
                <Text className="text-base font-semibold text-red-600 mb-1">Delete Account</Text>
                <Text className="text-sm text-red-500">
                  Permanently delete your account and all data
                </Text>
              </View>
              <Ionicons name="trash-outline" size={20} color="#dc2626" />
            </Pressable>
          </View>

          {/* Save Button */}
          {hasChanges && (
            <Pressable
              onPress={handleSave}
              className="bg-aura-600 rounded-full py-4 items-center shadow-lg"
            >
              <Text className="text-white font-semibold text-base">Save Changes</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
