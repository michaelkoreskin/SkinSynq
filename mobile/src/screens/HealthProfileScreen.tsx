import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Alert, Modal } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useUserStore } from "../state/userStore";
import { SkinType, FitzpatrickType, SkinConcern, HormoneContext } from "../types";

export default function HealthProfileScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { profile, updateProfile } = useUserStore();

  const [cycleLength, setCycleLength] = useState(profile?.averageCycleLength || 28);
  const [periodLength, setPeriodLength] = useState(profile?.averagePeriodLength || 5);
  const [isRegularCycle, setIsRegularCycle] = useState(profile?.isRegularCycle || false);
  const [skinType, setSkinType] = useState<SkinType | undefined>(profile?.skinType);
  const [fitzpatrickType, setFitzpatrickType] = useState<FitzpatrickType | undefined>(profile?.fitzpatrickType);
  const [skinConcerns, setSkinConcerns] = useState<SkinConcern[]>(profile?.skinConcerns || []);
  const [hormoneContext, setHormoneContext] = useState<HormoneContext>(profile?.hormoneContext || "none");
  const [steadyHormoneMode, setSteadyHormoneMode] = useState(profile?.steadyHormoneMode || false);

  // Modal states
  const [showCycleLengthModal, setShowCycleLengthModal] = useState(false);
  const [showPeriodLengthModal, setShowPeriodLengthModal] = useState(false);
  const [showCycleRegularityModal, setShowCycleRegularityModal] = useState(false);
  const [showSkinTypeModal, setShowSkinTypeModal] = useState(false);
  const [showFitzpatrickModal, setShowFitzpatrickModal] = useState(false);
  const [showSkinConcernsModal, setShowSkinConcernsModal] = useState(false);
  const [showHormoneContextModal, setShowHormoneContextModal] = useState(false);
  const [showSteadyHormoneModeModal, setShowSteadyHormoneModeModal] = useState(false);

  const handleSave = () => {
    updateProfile({
      averageCycleLength: cycleLength,
      averagePeriodLength: periodLength,
      isRegularCycle,
      skinType,
      fitzpatrickType,
      skinConcerns,
      hormoneContext,
      steadyHormoneMode,
    });
    Alert.alert("Success", "Your health profile has been updated");
  };

  const InfoCard = ({ icon, title, value, onPress }: any) => (
    <Pressable
      onPress={onPress}
      className="bg-white rounded-xl p-4 mb-4 flex-row items-center justify-between"
    >
      <View className="flex-row items-center flex-1">
        <View className="w-10 h-10 rounded-full bg-[#013220]/10 items-center justify-center mr-3">
          <Ionicons name={icon} size={20} color="#013220" />
        </View>
        <View className="flex-1">
          <Text className="text-sm text-stone-600 mb-1">{title}</Text>
          <Text className="text-lg font-semibold text-black">{value}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#a8a29e" />
    </Pressable>
  );

  const skinTypeOptions: { id: SkinType; label: string }[] = [
    { id: "dry", label: "Dry" },
    { id: "normal", label: "Normal" },
    { id: "combination", label: "Combination" },
    { id: "oily", label: "Oily" },
    { id: "sensitive", label: "Sensitive" },
  ];

  const fitzpatrickOptions: { id: FitzpatrickType; label: string; description: string }[] = [
    { id: "I", label: "Type I", description: "Very fair, always burns" },
    { id: "II", label: "Type II", description: "Fair, usually burns" },
    { id: "III", label: "Type III", description: "Medium, sometimes burns" },
    { id: "IV", label: "Type IV", description: "Olive, rarely burns" },
    { id: "V", label: "Type V", description: "Brown, very rarely burns" },
    { id: "VI", label: "Type VI", description: "Dark brown/black, never burns" },
  ];

  const skinConcernOptions: { id: SkinConcern; label: string }[] = [
    { id: "acne", label: "Acne" },
    { id: "dryness", label: "Dryness" },
    { id: "sensitivity", label: "Sensitivity" },
    { id: "aging", label: "Aging" },
    { id: "hyperpigmentation", label: "Hyperpigmentation" },
    { id: "oiliness", label: "Oiliness" },
    { id: "rosacea", label: "Rosacea" },
  ];

  const hormoneContextOptions: { id: HormoneContext; label: string }[] = [
    { id: "none", label: "Natural cycle" },
    { id: "pill_patch_ring", label: "Pill, Patch, or Ring" },
    { id: "hormonal_iud", label: "Hormonal IUD" },
    { id: "implant_shot", label: "Implant or Shot" },
    { id: "postpartum_lactating", label: "Postpartum/Lactating" },
  ];

  const formatSkinType = (type?: SkinType) => {
    if (!type) return "Not set";
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  const formatHormoneContext = (context: HormoneContext) => {
    const option = hormoneContextOptions.find(o => o.id === context);
    return option?.label || "Natural cycle";
  };

  return (
    <SafeAreaView className="flex-1 bg-stone-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <Pressable onPress={() => navigation.goBack()} className="p-2">
            <Ionicons name="arrow-back" size={24} color="#78716c" />
          </Pressable>
          <Text className="text-lg font-semibold text-black">Health Profile</Text>
          <View className="w-10" />
        </View>

        <View className="px-6 pt-6">
          {/* Cycle Information */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mb-4">
            Cycle Information
          </Text>
          
          <InfoCard
            icon="calendar-outline"
            title="Average Cycle Length"
            value={`${cycleLength} days`}
            onPress={() => setShowCycleLengthModal(true)}
          />

          <InfoCard
            icon="water-outline"
            title="Average Period Length"
            value={`${periodLength} days`}
            onPress={() => setShowPeriodLengthModal(true)}
          />

          <InfoCard
            icon="sync-outline"
            title="Cycle Regularity"
            value={isRegularCycle ? "Regular" : "Irregular"}
            onPress={() => setShowCycleRegularityModal(true)}
          />

          {/* Skin Information */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mt-6 mb-4">
            Skin Information
          </Text>

          <InfoCard
            icon="body-outline"
            title="Skin Type"
            value={formatSkinType(skinType)}
            onPress={() => setShowSkinTypeModal(true)}
          />

          <InfoCard
            icon="color-palette-outline"
            title="Fitzpatrick Type"
            value={fitzpatrickType || "Not set"}
            onPress={() => setShowFitzpatrickModal(true)}
          />

          <InfoCard
            icon="alert-circle-outline"
            title="Skin Concerns"
            value={`${skinConcerns.length} selected`}
            onPress={() => setShowSkinConcernsModal(true)}
          />

          {/* Hormone Context */}
          <Text className="text-sm font-semibold text-black uppercase tracking-wide mt-6 mb-4">
            Hormone Context
          </Text>

          <InfoCard
            icon="flask-outline"
            title="Hormone Context"
            value={formatHormoneContext(hormoneContext)}
            onPress={() => setShowHormoneContextModal(true)}
          />

          <InfoCard
            icon="fitness-outline"
            title="Steady Hormone Mode"
            value={steadyHormoneMode ? "Enabled" : "Disabled"}
            onPress={() => setShowSteadyHormoneModeModal(true)}
          />

          {/* Save Button */}
          <Pressable
            onPress={handleSave}
            className="bg-[#013220] rounded-full py-4 items-center shadow-lg mt-6"
          >
            <Text className="font-semibold text-white text-base">Save Changes</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Modals for editing fields */}

      {/* Skin Type Modal */}
      <Modal visible={showSkinTypeModal} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6 pb-8">
            <Text className="text-xl font-bold text-black mb-4">Select Skin Type</Text>
            {skinTypeOptions.map((option) => (
              <Pressable
                key={option.id}
                onPress={() => {
                  setSkinType(option.id);
                  setShowSkinTypeModal(false);
                }}
                className={`p-4 rounded-xl mb-2 ${skinType === option.id ? "bg-[#013220]/10 border-2 border-[#013220]" : "bg-stone-50"}`}
              >
                <Text className={`font-medium ${skinType === option.id ? "text-[#013220]" : "text-black"}`}>
                  {option.label}
                </Text>
              </Pressable>
            ))}
            <Pressable onPress={() => setShowSkinTypeModal(false)} className="mt-4 p-4 bg-stone-200 rounded-xl">
              <Text className="text-center font-semibold text-black">Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Fitzpatrick Type Modal */}
      <Modal visible={showFitzpatrickModal} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6 pb-8">
            <Text className="text-xl font-bold text-black mb-4">Select Fitzpatrick Type</Text>
            <ScrollView style={{ maxHeight: 400 }}>
              {fitzpatrickOptions.map((option) => (
                <Pressable
                  key={option.id}
                  onPress={() => {
                    setFitzpatrickType(option.id);
                    setShowFitzpatrickModal(false);
                  }}
                  className={`p-4 rounded-xl mb-2 ${fitzpatrickType === option.id ? "bg-[#013220]/10 border-2 border-[#013220]" : "bg-stone-50"}`}
                >
                  <Text className={`font-semibold mb-1 ${fitzpatrickType === option.id ? "text-[#013220]" : "text-black"}`}>
                    {option.label}
                  </Text>
                  <Text className="text-sm text-stone-600">{option.description}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <Pressable onPress={() => setShowFitzpatrickModal(false)} className="mt-4 p-4 bg-stone-200 rounded-xl">
              <Text className="text-center font-semibold text-black">Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Skin Concerns Modal */}
      <Modal visible={showSkinConcernsModal} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6 pb-8">
            <Text className="text-xl font-bold text-black mb-4">Select Skin Concerns</Text>
            <Text className="text-sm text-stone-600 mb-4">Select all that apply</Text>
            {skinConcernOptions.map((option) => (
              <Pressable
                key={option.id}
                onPress={() => {
                  setSkinConcerns(prev =>
                    prev.includes(option.id)
                      ? prev.filter(c => c !== option.id)
                      : [...prev, option.id]
                  );
                }}
                className={`p-4 rounded-xl mb-2 flex-row items-center ${skinConcerns.includes(option.id) ? "bg-[#013220]/10 border-2 border-[#013220]" : "bg-stone-50"}`}
              >
                <View className={`w-6 h-6 rounded-full border-2 mr-3 items-center justify-center ${skinConcerns.includes(option.id) ? "border-[#013220] bg-[#013220]" : "border-stone-400"}`}>
                  {skinConcerns.includes(option.id) && (
                    <Ionicons name="checkmark" size={16} color="white" />
                  )}
                </View>
                <Text className={`font-medium ${skinConcerns.includes(option.id) ? "text-[#013220]" : "text-black"}`}>
                  {option.label}
                </Text>
              </Pressable>
            ))}
            <Pressable onPress={() => setShowSkinConcernsModal(false)} className="mt-4 p-4 bg-[#013220] rounded-xl">
              <Text className="text-center font-semibold text-white">Done</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Hormone Context Modal */}
      <Modal visible={showHormoneContextModal} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6 pb-8">
            <Text className="text-xl font-bold text-black mb-4">Select Hormone Context</Text>
            {hormoneContextOptions.map((option) => (
              <Pressable
                key={option.id}
                onPress={() => {
                  setHormoneContext(option.id);
                  setShowHormoneContextModal(false);
                }}
                className={`p-4 rounded-xl mb-2 ${hormoneContext === option.id ? "bg-[#013220]/10 border-2 border-[#013220]" : "bg-stone-50"}`}
              >
                <Text className={`font-medium ${hormoneContext === option.id ? "text-[#013220]" : "text-black"}`}>
                  {option.label}
                </Text>
              </Pressable>
            ))}
            <Pressable onPress={() => setShowHormoneContextModal(false)} className="mt-4 p-4 bg-stone-200 rounded-xl">
              <Text className="text-center font-semibold text-black">Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Steady Hormone Mode Modal */}
      <Modal visible={showSteadyHormoneModeModal} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6 pb-8">
            <Text className="text-xl font-bold text-black mb-4">Steady Hormone Mode</Text>
            <Pressable
              onPress={() => {
                setSteadyHormoneMode(false);
                setShowSteadyHormoneModeModal(false);
              }}
              className={`p-4 rounded-xl mb-2 ${!steadyHormoneMode ? "bg-[#013220]/10 border-2 border-[#013220]" : "bg-stone-50"}`}
            >
              <Text className={`font-medium ${!steadyHormoneMode ? "text-[#013220]" : "text-black"}`}>Disabled</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setSteadyHormoneMode(true);
                setShowSteadyHormoneModeModal(false);
              }}
              className={`p-4 rounded-xl mb-2 ${steadyHormoneMode ? "bg-[#013220]/10 border-2 border-[#013220]" : "bg-stone-50"}`}
            >
              <Text className={`font-medium ${steadyHormoneMode ? "text-[#013220]" : "text-black"}`}>Enabled</Text>
            </Pressable>
            <Pressable onPress={() => setShowSteadyHormoneModeModal(false)} className="mt-4 p-4 bg-stone-200 rounded-xl">
              <Text className="text-center font-semibold text-black">Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Cycle Regularity Modal */}
      <Modal visible={showCycleRegularityModal} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6 pb-8">
            <Text className="text-xl font-bold text-black mb-4">Cycle Regularity</Text>
            <Pressable
              onPress={() => {
                setIsRegularCycle(true);
                setShowCycleRegularityModal(false);
              }}
              className={`p-4 rounded-xl mb-2 ${isRegularCycle ? "bg-[#013220]/10 border-2 border-[#013220]" : "bg-stone-50"}`}
            >
              <Text className={`font-medium ${isRegularCycle ? "text-[#013220]" : "text-black"}`}>Regular</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setIsRegularCycle(false);
                setShowCycleRegularityModal(false);
              }}
              className={`p-4 rounded-xl mb-2 ${!isRegularCycle ? "bg-[#013220]/10 border-2 border-[#013220]" : "bg-stone-50"}`}
            >
              <Text className={`font-medium ${!isRegularCycle ? "text-[#013220]" : "text-black"}`}>Irregular</Text>
            </Pressable>
            <Pressable onPress={() => setShowCycleRegularityModal(false)} className="mt-4 p-4 bg-stone-200 rounded-xl">
              <Text className="text-center font-semibold text-black">Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
