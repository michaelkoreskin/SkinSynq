import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserProfile, SkinConcern } from "../types";

interface UserState {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  setSkinConcerns: (concerns: SkinConcern[]) => void;
  setLastPeriodDate: (date: string) => void;
  setAverageCycleLength: (length: number) => void;
  completeOnboarding: () => void;
  resetProfile: () => void;
}

const defaultProfile: UserProfile = {
  name: "",
  skinConcerns: [],
  lastPeriodDate: "",
  averageCycleLength: 28,
  hasCompletedOnboarding: false,
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      profile: defaultProfile,
      
      setProfile: (profile) => set({ profile }),
      
      updateProfile: (updates) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, ...updates } });
      },
      
      setSkinConcerns: (concerns) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, skinConcerns: concerns } });
      },
      
      setLastPeriodDate: (date) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, lastPeriodDate: date } });
      },
      
      setAverageCycleLength: (length) => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, averageCycleLength: length } });
      },
      
      completeOnboarding: () => {
        const currentProfile = get().profile || defaultProfile;
        set({ profile: { ...currentProfile, hasCompletedOnboarding: true } });
      },
      
      resetProfile: () => set({ profile: defaultProfile }),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);