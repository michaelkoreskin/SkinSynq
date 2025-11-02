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
  menstrual: "Your skin needs gentle care & soothing",
  follicular: "Perfect time for active treatments & renewal",
  ovulatory: "Maintain your glow with protection & hydration",
  luteal: "Your skin needs extra hydration & protection",
} as const;

export const PHASE_MANTRAS = {
  menstrual: "Reset, retreat, renew.",
  follicular: "Strength builds quietly.",
  ovulatory: "Glow from resilience.",
  luteal: "Nourish what's tender.",
} as const;

export const PHASE_DURATIONS = {
  menstrual: 5,    // Days 1-5
  follicular: 8,   // Days 6-13  
  ovulatory: 3,    // Days 14-16
  luteal: 12,      // Days 17-28
} as const;

export interface PhaseWindows {
  menstrual: { start: number; end: number };
  follicular: { start: number; end: number };
  ovulatory: { start: number; end: number };
  luteal: { start: number; end: number };
}

export function calculatePhaseWindows(cycleLength: number): PhaseWindows {
  // Scale phase windows based on cycle length
  // Base windows: Menstrual 1-5, Follicular 6-13, Ovulatory 14-16, Luteal 17-end
  
  const menstrualEnd = 5; // Fixed 5 days
  const ovulatoryStart = Math.round(cycleLength * 0.5); // Around mid-cycle
  const ovulatoryEnd = ovulatoryStart + 2; // 3-day window
  const follicularEnd = ovulatoryStart - 1;
  const lutealStart = ovulatoryEnd + 1;
  
  return {
    menstrual: { start: 1, end: menstrualEnd },
    follicular: { start: menstrualEnd + 1, end: follicularEnd },
    ovulatory: { start: ovulatoryStart, end: ovulatoryEnd },
    luteal: { start: lutealStart, end: cycleLength }
  };
}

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
  
  // Get scaled phase windows for this cycle length
  const windows = calculatePhaseWindows(cycleLength);
  
  // Determine current phase based on scaled windows
  let phase: CyclePhase;
  let phaseStartDay: number;
  let phaseEndDay: number;
  
  if (cycleDay >= windows.menstrual.start && cycleDay <= windows.menstrual.end) {
    phase = "menstrual";
    phaseStartDay = windows.menstrual.start;
    phaseEndDay = windows.menstrual.end;
  } else if (cycleDay >= windows.follicular.start && cycleDay <= windows.follicular.end) {
    phase = "follicular";
    phaseStartDay = windows.follicular.start;
    phaseEndDay = windows.follicular.end;
  } else if (cycleDay >= windows.ovulatory.start && cycleDay <= windows.ovulatory.end) {
    phase = "ovulatory";
    phaseStartDay = windows.ovulatory.start;
    phaseEndDay = windows.ovulatory.end;
  } else {
    phase = "luteal";
    phaseStartDay = windows.luteal.start;
    phaseEndDay = windows.luteal.end;
  }
  
  // Calculate progress within current phase (0-1)
  const phaseDuration = phaseEndDay - phaseStartDay + 1;
  const dayInPhase = cycleDay - phaseStartDay + 1;
  const phaseProgress = Math.min(dayInPhase / phaseDuration, 1);
  
  // Calculate days until next phase
  const daysUntilNextPhase = phaseEndDay - cycleDay + 1;
  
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
    menstrual: "#DB7C67", // Reboot - coral/salmon
    follicular: "#013220", // Reset - deep green
    ovulatory: "#6C867D", // Radiance - sage green (swapped with Rescue)
    luteal: "#5C4F4C", // Rescue - brownish gray (swapped with Radiance)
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
    menstrual: "#fef2f2", // red-50
    follicular: "#f0fdf4", // green-50
    ovulatory: "#fffbeb", // amber-50
    luteal: "#f5f3ff", // violet-50
  };
  return backgrounds[phase];
}

export function logNewPeriod(
  newPeriodDate: string,
  previousLastPeriodDate: string,
  cycleLength: number
): { actualCycleLength: number; adjustedCycleLength: number } {
  const previousPeriod = new Date(previousLastPeriodDate);
  const newPeriod = new Date(newPeriodDate);
  
  // Calculate actual cycle length from this period
  const actualCycleLength = Math.floor(
    (newPeriod.getTime() - previousPeriod.getTime()) / (1000 * 60 * 60 * 24)
  );
  
  // Adjust average cycle length (weighted average with previous)
  const adjustedCycleLength = Math.round((cycleLength * 0.7) + (actualCycleLength * 0.3));
  
  return {
    actualCycleLength,
    adjustedCycleLength: Math.max(21, Math.min(35, adjustedCycleLength)) // Keep within reasonable bounds
  };
}

export function shouldUpdateCycleLength(
  actualLength: number,
  currentAverage: number,
  tolerance: number = 3
): boolean {
  return Math.abs(actualLength - currentAverage) > tolerance;
}