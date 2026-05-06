import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TrackingEntry, SkinCondition, MoodLevel, FlowLevel, PMSSymptom } from "../types";

interface TrackingState {
  entries: TrackingEntry[];
  addEntry: (entry: Omit<TrackingEntry, "id">) => void;
  updateEntry: (id: string, updates: Partial<TrackingEntry>) => void;
  getEntriesForDate: (date: string) => TrackingEntry[];
  getEntriesForDateRange: (startDate: string, endDate: string) => TrackingEntry[];
  logSkinCondition: (date: string, condition: SkinCondition) => void;
  logSkinConditions: (date: string, conditions: SkinCondition[]) => void;
  logMood: (date: string, mood: MoodLevel) => void;
  logFlow: (date: string, flow: FlowLevel) => void;
  logPMSSymptoms: (date: string, symptoms: PMSSymptom[]) => void;
  logEnergyLevel: (date: string, level: 1 | 2 | 3 | 4 | 5) => void;
  logSleepQuality: (date: string, quality: 1 | 2 | 3 | 4 | 5) => void;
  logWaterIntake: (date: string, glasses: number) => void;
  logExercise: (date: string, exercised: boolean) => void;
  logStressLevel: (date: string, level: 1 | 2 | 3 | 4 | 5) => void;
  logPeriodStart: (date: string) => void;
  logPeriodEnd: (date: string) => void;
  getTrackingDataForMonth: (year: number, month: number) => TrackingEntry[];
  resetEntries: () => void;
}

export const useTrackingStore = create<TrackingState>()(
  persist(
    (set, get) => ({
      entries: [],
      
      addEntry: (entryData) => {
        const id = Date.now().toString();
        const entry: TrackingEntry = { id, ...entryData };
        set((state) => ({ entries: [...state.entries, entry] }));
      },
      
      updateEntry: (id, updates) => {
        set((state) => ({
          entries: state.entries.map((entry) =>
            entry.id === id ? { ...entry, ...updates } : entry
          ),
        }));
      },
      
      getEntriesForDate: (date) => {
        const entries = get().entries;
        return entries.filter((entry) => entry.date === date);
      },
      
      getEntriesForDateRange: (startDate, endDate) => {
        const entries = get().entries;
        return entries.filter((entry) => {
          const entryDate = new Date(entry.date);
          const start = new Date(startDate);
          const end = new Date(endDate);
          return entryDate >= start && entryDate <= end;
        });
      },
      
      logSkinCondition: (date, condition) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];
        
        if (existingEntry) {
          get().updateEntry(existingEntry.id, { skinCondition: condition });
        } else {
          get().addEntry({ date, skinCondition: condition });
        }
      },
      
      logSkinConditions: (date, conditions) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];
        
        if (existingEntry) {
          get().updateEntry(existingEntry.id, { skinConditions: conditions });
        } else {
          get().addEntry({ date, skinConditions: conditions });
        }
      },
      
      logMood: (date, mood) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];
        
        if (existingEntry) {
          get().updateEntry(existingEntry.id, { mood });
        } else {
          get().addEntry({ date, mood });
        }
      },
      
      logFlow: (date, flow) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];

        if (existingEntry) {
          get().updateEntry(existingEntry.id, { flow });
        } else {
          get().addEntry({ date, flow });
        }
      },

      logPMSSymptoms: (date, symptoms) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];

        if (existingEntry) {
          get().updateEntry(existingEntry.id, { pmsSymptoms: symptoms });
        } else {
          get().addEntry({ date, pmsSymptoms: symptoms });
        }
      },

      logEnergyLevel: (date, level) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];

        if (existingEntry) {
          get().updateEntry(existingEntry.id, { energyLevel: level });
        } else {
          get().addEntry({ date, energyLevel: level });
        }
      },

      logSleepQuality: (date, quality) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];

        if (existingEntry) {
          get().updateEntry(existingEntry.id, { sleepQuality: quality });
        } else {
          get().addEntry({ date, sleepQuality: quality });
        }
      },

      logWaterIntake: (date, glasses) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];

        if (existingEntry) {
          get().updateEntry(existingEntry.id, { waterIntake: glasses });
        } else {
          get().addEntry({ date, waterIntake: glasses });
        }
      },

      logExercise: (date, exercised) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];

        if (existingEntry) {
          get().updateEntry(existingEntry.id, { exercised });
        } else {
          get().addEntry({ date, exercised });
        }
      },

      logStressLevel: (date, level) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];

        if (existingEntry) {
          get().updateEntry(existingEntry.id, { stressLevel: level });
        } else {
          get().addEntry({ date, stressLevel: level });
        }
      },
      
      logPeriodStart: (date) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];
        
        if (existingEntry) {
          get().updateEntry(existingEntry.id, { flow: existingEntry.flow || "medium" });
        } else {
          get().addEntry({ date, flow: "medium" });
        }
      },
      
      logPeriodEnd: (date) => {
        const existingEntries = get().getEntriesForDate(date);
        const existingEntry = existingEntries[0];
        
        if (existingEntry) {
          get().updateEntry(existingEntry.id, { flow: "spotting" });
        } else {
          get().addEntry({ date, flow: "spotting" });
        }
      },
      
      getTrackingDataForMonth: (year, month) => {
        const entries = get().entries;
        return entries.filter((entry) => {
          const entryDate = new Date(entry.date);
          return entryDate.getFullYear() === year && entryDate.getMonth() === month;
        });
      },
      
      resetEntries: () => set({ entries: [] }),
    }),
    {
      name: "tracking-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);