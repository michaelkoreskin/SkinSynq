import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserProfile, SkinConcern, SkinGoal, SkinType, HormoneContext, ActiveToAvoid } from "../types";

interface UserState {
  profile: UserProfile | null;
  isFirstLaunch: boolean;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  setSkinConcerns: (concerns: SkinConcern[]) => void;
  setSkinGoals: (goals: SkinGoal[]) => void;
  setSkinType: (type: SkinType) => void;
  setHormoneContext: (context: HormoneContext) => void;
  setActivesToAvoid: (actives: ActiveToAvoid[]) => void;
  setLastPeriodDate: (date: string) => void;
  setAverageCycleLength: (length: number) => void;
  setAveragePeriodLength: (length: number) => void;
  completeOnboarding: () => void;
  markFirstLaunchComplete: () => void;
  resetProfile: () => void;
}

const defaultProfile: UserProfile = {
  skinGoals: [],
  skinType: "normal",
  lastPeriodDate: "",
  averageCycleLength: 28,
  averagePeriodLength: 5,
  typicalFlow: "medium",
  pmsSymptoms: [],
  isRegularCycle: true,
  hormoneContext: "none",
  steadyHormoneMode: false,
  fragranceFreePreferred: false,
  pregnancySafeMode: false,
  activesToAvoid: [],
  allergies: "",
  skinConcerns: [], // Legacy
  hasCompletedOnboarding: false,
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      profile: defaultProfile,
      isFirstLaunch: true, // Default to true for new installs

      setProfile: (profile) => set({ profile }),

      updateProfile: (updates) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, ...updates } });
      },

      setSkinConcerns: (concerns) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, skinConcerns: concerns } });
      },

      setSkinGoals: (goals) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, skinGoals: goals } });
      },

      setSkinType: (type) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, skinType: type } });
      },

      setHormoneContext: (context) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, hormoneContext: context } });
      },

      setActivesToAvoid: (actives) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, activesToAvoid: actives } });
      },

      setLastPeriodDate: (date) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, lastPeriodDate: date } });
      },

      setAverageCycleLength: (length) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, averageCycleLength: length } });
      },

      setAveragePeriodLength: (length) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, averagePeriodLength: length } });
      },

      completeOnboarding: () => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, hasCompletedOnboarding: true } });
      },

      markFirstLaunchComplete: () => {
        set({ isFirstLaunch: false });
      },

      resetProfile: () => set({ profile: defaultProfile }),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);