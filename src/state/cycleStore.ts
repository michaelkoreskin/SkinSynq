import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CycleData, CyclePhase, CycleEntry } from "../types";
import { calculateCycleInfo, logNewPeriod, shouldUpdateCycleLength, PHASE_NAMES } from "../utils/cycleCalculations";
import { NotificationService } from "../services/notificationService";

interface CycleState {
  cycleData: CycleData | null;
  setCycleData: (data: CycleData) => void;
  updateCurrentPhase: (phase: CyclePhase, day: number) => void;
  addCycleEntry: (entry: CycleEntry) => void;
  logPeriodStart: (periodDate: string, cycleLength: number, updateUserCycleLength: (newLength: number) => void) => void;
  recomputePhases: (lastPeriodDate: string, cycleLength: number) => void;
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
      
      logPeriodStart: (periodDate, cycleLength, updateUserCycleLength) => {
        const currentData = get().cycleData;
        if (currentData) {
          // Calculate new cycle length based on actual period timing
          const { actualCycleLength, adjustedCycleLength } = logNewPeriod(
            periodDate,
            currentData.nextPeriodDate, // Use previous expected date as reference
            cycleLength
          );
          
          // Update user's average cycle length if significantly different
          if (shouldUpdateCycleLength(actualCycleLength, cycleLength)) {
            updateUserCycleLength(adjustedCycleLength);
          }
          
          // Recompute phases with new period start
          get().recomputePhases(periodDate, adjustedCycleLength);
        }
      },
      
      recomputePhases: (lastPeriodDate, cycleLength) => {
        const cycleInfo = calculateCycleInfo(lastPeriodDate, cycleLength);
        
        // Calculate next period date
        const nextPeriodDate = new Date(lastPeriodDate);
        nextPeriodDate.setDate(nextPeriodDate.getDate() + cycleLength);
        
        // Create new cycle entry
        const newEntry: CycleEntry = {
          date: new Date().toISOString(),
          phase: cycleInfo.phase,
          day: cycleInfo.day,
        };
        
        const currentData = get().cycleData;
        const updatedHistory = currentData ? [...currentData.cycleHistory, newEntry] : [newEntry];
        
        set({
          cycleData: {
            currentPhase: cycleInfo.phase,
            currentDay: cycleInfo.day,
            nextPeriodDate: nextPeriodDate.toISOString(),
            cycleHistory: updatedHistory,
          }
        });

        // Schedule phase change notification if there's a next phase change
        try {
          if (cycleInfo.daysUntilNextPhase > 0) {
            const nextPhaseName = PHASE_NAMES[cycleInfo.nextPhase];
            NotificationService.schedulePhaseChangeNotification(
              nextPhaseName,
              cycleInfo.daysUntilNextPhase,
              true // This should come from settings, but defaulting to true
            );
          }
        } catch (error) {
          console.error("Error scheduling phase change notification:", error);
        }
      },
      
      resetCycleData: () => set({ cycleData: null }),
    }),
    {
      name: "cycle-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);