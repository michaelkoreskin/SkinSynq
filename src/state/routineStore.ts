import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Routine, CyclePhase } from "../types";

interface RoutineState {
  routines: Routine[];
  setRoutines: (routines: Routine[]) => void;
  getRoutineForPhase: (phase: CyclePhase, type: "morning" | "evening") => Routine | null;
  toggleStepCompletion: (routineId: string, stepId: string) => void;
  resetDailyProgress: () => void;
  getCompletionRate: (routineId: string) => number;
  resetRoutines: () => void;
}

export const useRoutineStore = create<RoutineState>()(
  persist(
    (set, get) => ({
      routines: [],
      
      setRoutines: (routines) => set({ routines }),
      
      getRoutineForPhase: (phase, type) => {
        const routines = get().routines;
        return routines.find((routine) => 
          routine.phase === phase && routine.type === type
        ) || null;
      },
      
      toggleStepCompletion: (routineId, stepId) => {
        set((state) => ({
          routines: state.routines.map((routine) =>
            routine.id === routineId
              ? {
                  ...routine,
                  steps: routine.steps.map((step) =>
                    step.id === stepId
                      ? { ...step, completed: !step.completed }
                      : step
                  ),
                }
              : routine
          ),
        }));
      },
      
      resetDailyProgress: () => {
        set((state) => ({
          routines: state.routines.map((routine) => ({
            ...routine,
            steps: routine.steps.map((step) => ({
              ...step,
              completed: false,
            })),
          })),
        }));
      },
      
      getCompletionRate: (routineId) => {
        const routines = get().routines;
        const routine = routines.find((r) => r.id === routineId);
        if (!routine || routine.steps.length === 0) return 0;
        
        const completedSteps = routine.steps.filter((step) => step.completed).length;
        return Math.round((completedSteps / routine.steps.length) * 100);
      },
      
      resetRoutines: () => set({ routines: [] }),
    }),
    {
      name: "routine-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);