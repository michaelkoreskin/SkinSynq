import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CycleData, CyclePhase, CycleEntry } from "../types";

interface CycleState {
  cycleData: CycleData | null;
  setCycleData: (data: CycleData) => void;
  updateCurrentPhase: (phase: CyclePhase, day: number) => void;
  addCycleEntry: (entry: CycleEntry) => void;
  getCycleHistory: () => CycleEntry[];
  resetCycleData: () => void;
}

export const useCycleStore = create<CycleState>()(
  persist(
    (set, get) => ({
      cycleData: null,
      
      setCycleData: (data) => set({ cycleData: data }),
      
      updateCurrentPhase: (phase, day) => {
        const currentData = get().cycleData;
        if (currentData) {
          set({
            cycleData: {
              ...currentData,
              currentPhase: phase,
              currentDay: day,
            }
          });
        }
      },
      
      addCycleEntry: (entry) => {
        const currentData = get().cycleData;
        if (currentData) {
          const updatedHistory = [...currentData.cycleHistory, entry];
          set({
            cycleData: {
              ...currentData,
              cycleHistory: updatedHistory,
            }
          });
        }
      },
      
      getCycleHistory: () => {
        const currentData = get().cycleData;
        return currentData?.cycleHistory || [];
      },
      
      resetCycleData: () => set({ cycleData: null }),
    }),
    {
      name: "cycle-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);