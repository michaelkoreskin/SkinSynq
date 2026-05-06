import { calculateCycleInfo, calculatePhaseWindows, logNewPeriod } from "./cycleCalculations";

// Test function to verify phase logic works correctly
export function testPhaseLogic() {
  console.log("=== Testing Phase Logic ===");
  
  // Test 1: Standard 28-day cycle
  console.log("\n1. Testing 28-day cycle:");
  const windows28 = calculatePhaseWindows(28);
  console.log("Phase windows for 28-day cycle:", windows28);
  
  // Test different cycle days
  const testDate = "2024-01-01T00:00:00.000Z";
  for (let day = 1; day <= 28; day++) {
    const testDateForDay = new Date(testDate);
    testDateForDay.setDate(testDateForDay.getDate() + (day - 1));
    const info = calculateCycleInfo(testDateForDay.toISOString(), 28);
    if (day === 1 || day === 6 || day === 14 || day === 17 || day === 28) {
      console.log(`Day ${day}: ${info.phase} (${info.phaseProgress.toFixed(2)} progress)`);
    }
  }
  
  // Test 2: Short 24-day cycle
  console.log("\n2. Testing 24-day cycle:");
  const windows24 = calculatePhaseWindows(24);
  console.log("Phase windows for 24-day cycle:", windows24);
  
  // Test 3: Long 32-day cycle
  console.log("\n3. Testing 32-day cycle:");
  const windows32 = calculatePhaseWindows(32);
  console.log("Phase windows for 32-day cycle:", windows32);
  
  // Test 4: Period logging
  console.log("\n4. Testing period logging:");
  const periodResult = logNewPeriod(
    "2024-02-01T00:00:00.000Z", // New period
    "2024-01-04T00:00:00.000Z", // Previous period
    28 // Current average
  );
  console.log("Period logging result:", periodResult);
  
  console.log("\n=== Phase Logic Tests Complete ===");
}

// Export for use in development
if (__DEV__) {
  // @ts-ignore
  global.testPhaseLogic = testPhaseLogic;
}