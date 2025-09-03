import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NotificationSettings } from "../types";
import { updateRoutineNotifications } from "../services/notificationService";

interface SettingsState {
  notifications: NotificationSettings;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => Promise<void>;
  resetSettings: () => void;
}

const defaultNotificationSettings: NotificationSettings = {
  morningRoutineEnabled: true,
  morningRoutineTime: "08:00",
  eveningRoutineEnabled: true,
  eveningRoutineTime: "21:00",
  phaseChangeEnabled: true,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      notifications: defaultNotificationSettings,
      
      updateNotificationSettings: async (settings) => {
        const currentSettings = get().notifications;
        const newSettings = { ...currentSettings, ...settings };
        set({
          notifications: newSettings
        });
        
        // Update scheduled notifications
        try {
          await updateRoutineNotifications(newSettings);
        } catch (error) {
          console.error("Error updating notifications:", error);
        }
      },
      
      resetSettings: () => set({ notifications: defaultNotificationSettings }),
    }),
    {
      name: "settings-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);