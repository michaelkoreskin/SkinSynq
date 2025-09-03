import { CyclePhase } from "../types";

export interface CycleInfo {
  phase: CyclePhase;
  day: number;
  daysUntilNextPhase: number;
  nextPhase: CyclePhase;
  phaseProgress: number; // 0-1
}

export const PHASE_NAMES = {
  menstrual: "Reboot",
  follicular: "Reset", 
  ovulatory: "Radiance",
  luteal: "Rescue",
} as const;

export const PHASE_DESCRIPTIONS = {
  menstrual: "Time to rest and reset. Focus on gentle, soothing skincare.",
  follicular: "Energy is building. Perfect time for active ingredients and treatments.",
  ovulatory: "You're glowing! Maintain your routine and protect that radiance.",
  luteal: "Hormones are shifting. Support your skin through potential changes.",
} as const;

export const PHASE_DURATIONS = {
  menstrual: 5,    // Days 1-5
  follicular: 8,   // Days 6-13  
  ovulatory: 3,    // Days 14-16
  luteal: 12,      // Days 17-28
} as const;

export function calculateCycleInfo(
  lastPeriodDate: string,
  cycleLength: number = 28
): CycleInfo {
  const lastPeriod = new Date(lastPeriodDate);
  const today = new Date();
  
  // Calculate days since last period
  const daysSinceLastPeriod = Math.floor(
    (today.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24)
  );
  
  // Calculate current cycle day (1-based)
  const cycleDay = (daysSinceLastPeriod % cycleLength) + 1;
  
  // Determine current phase based on cycle day
  let phase: CyclePhase;
  let phaseStartDay: number;
  let phaseDuration: number;
  
  if (cycleDay <= 5) {
    phase = "menstrual";
    phaseStartDay = 1;
    phaseDuration = PHASE_DURATIONS.menstrual;
  } else if (cycleDay <= 13) {
    phase = "follicular";
    phaseStartDay = 6;
    phaseDuration = PHASE_DURATIONS.follicular;
  } else if (cycleDay <= 16) {
    phase = "ovulatory";
    phaseStartDay = 14;
    phaseDuration = PHASE_DURATIONS.ovulatory;
  } else {
    phase = "luteal";
    phaseStartDay = 17;
    phaseDuration = PHASE_DURATIONS.luteal;
  }
  
  // Calculate progress within current phase (0-1)
  const dayInPhase = cycleDay - phaseStartDay + 1;
  const phaseProgress = Math.min(dayInPhase / phaseDuration, 1);
  
  // Calculate days until next phase
  const daysUntilNextPhase = phaseDuration - dayInPhase + 1;
  
  // Determine next phase
  const nextPhase: CyclePhase = 
    phase === "menstrual" ? "follicular" :
    phase === "follicular" ? "ovulatory" :
    phase === "ovulatory" ? "luteal" :
    "menstrual";
  
  return {
    phase,
    day: cycleDay,
    daysUntilNextPhase: Math.max(0, daysUntilNextPhase),
    nextPhase,
    phaseProgress,
  };
}

export function getNextPeriodDate(lastPeriodDate: string, cycleLength: number = 28): Date {
  const lastPeriod = new Date(lastPeriodDate);
  const nextPeriod = new Date(lastPeriod);
  nextPeriod.setDate(lastPeriod.getDate() + cycleLength);
  return nextPeriod;
}

export function getDaysUntilPeriod(lastPeriodDate: string, cycleLength: number = 28): number {
  const nextPeriod = getNextPeriodDate(lastPeriodDate, cycleLength);
  const today = new Date();
  const daysUntil = Math.ceil((nextPeriod.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, daysUntil);
}

export function getPhaseColor(phase: CyclePhase): string {
  const colors = {
    menstrual: "#e07a5f", // soft terracotta
    follicular: "#d4c4b0", // warm beige
    ovulatory: "#f2cc8f", // light terracotta
    luteal: "#a8a29e", // muted stone
  };
  return colors[phase];
}

export function getPhaseGradient(phase: CyclePhase): string {
  const gradients = {
    menstrual: "bg-phase-menstrual",
    follicular: "bg-phase-follicular", 
    ovulatory: "bg-phase-ovulatory",
    luteal: "bg-phase-luteal",
  };
  return gradients[phase];
}

export function getPhaseBackgroundColor(phase: CyclePhase): string {
  const backgrounds = {
    menstrual: "#fef7f3", // terracotta-50
    follicular: "#f9f7f4", // sand-100
    ovulatory: "#fef7f3", // terracotta-50
    luteal: "#f5f5f4", // stone-100
  };
  return backgrounds[phase];
}