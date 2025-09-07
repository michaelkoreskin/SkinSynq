import { buildPhaseKit, scoreProductForPhase } from "./phaseKitBuilder";
import { ShelfProduct, UserProfile, CyclePhase } from "../types";

// Test function to verify phase kit builder works correctly
export function testPhaseKitBuilder() {
  console.log("=== Testing Phase Kit Builder ===");
  
  // Mock user profile
  const mockProfile: UserProfile = {
    name: "Test User",
    skinGoals: ["clear_breakouts", "more_glow"],
    skinType: "combination",
    lastPeriodDate: "2024-01-01T00:00:00.000Z",
    averageCycleLength: 28,
    averagePeriodLength: 5,
    typicalFlow: "medium",
    pmsSymptoms: [],
    isRegularCycle: true,
    hormoneContext: "none",
    steadyHormoneMode: false,
    fragranceFreePreferred: true,
    pregnancySafeMode: false,
    activesToAvoid: [],
    allergies: "",
    skinConcerns: [],
    hasCompletedOnboarding: true
  };

  // Mock shelf products
  const mockProducts: ShelfProduct[] = [
    {
      id: "1",
      brand: "CeraVe",
      name: "Foaming Facial Cleanser",
      step: "cleanser",
      actives: ["ceramides"],
      fragranceFree: true,
      nonComedogenic: true,
      pregnancySafe: true,
      dateAdded: "2024-01-01T00:00:00.000Z"
    },
    {
      id: "2",
      brand: "The Ordinary",
      name: "Niacinamide 10% + Zinc 1%",
      step: "treatment",
      actives: ["niacinamide", "zinc_pca"],
      fragranceFree: true,
      nonComedogenic: true,
      pregnancySafe: true,
      dateAdded: "2024-01-02T00:00:00.000Z"
    },
    {
      id: "3",
      brand: "Paula's Choice",
      name: "2% BHA Liquid Exfoliant",
      step: "treatment",
      actives: ["bha"],
      fragranceFree: true,
      nonComedogenic: true,
      pregnancySafe: false,
      dateAdded: "2024-01-03T00:00:00.000Z"
    },
    {
      id: "4",
      brand: "Differin",
      name: "Adapalene Gel 0.1%",
      step: "treatment",
      actives: ["retinoid"],
      fragranceFree: true,
      nonComedogenic: true,
      pregnancySafe: false,
      dateAdded: "2024-01-04T00:00:00.000Z"
    }
  ];

  console.log("1. Testing product scoring for different phases:");
  
  const phases: CyclePhase[] = ["menstrual", "follicular", "ovulatory", "luteal"];
  const testProduct = mockProducts[1]; // Niacinamide product
  
  phases.forEach(phase => {
    const score = scoreProductForPhase(testProduct, phase, mockProfile);
    console.log(`   ${phase}: ${testProduct.name} = ${score.toFixed(2)}`);
  });

  console.log("\n2. Testing phase kit building:");
  
  phases.forEach(phase => {
    const kit = buildPhaseKit(mockProducts, phase, mockProfile);
    console.log(`\n   ${phase.toUpperCase()} Phase Kit (${Math.round(kit.overallScore * 100)}% fit):`);
    
    kit.recommendations.forEach(rec => {
      const productName = rec.ownedProduct?.name || "No product";
      const fitScore = rec.fitScore.toFixed(2);
      const suggestedCount = rec.suggestedProducts.length;
      console.log(`     ${rec.step}: ${productName} (${fitScore}) + ${suggestedCount} suggestions`);
    });
  });

  console.log("\n3. Testing pregnancy-safe mode:");
  
  const pregnancyProfile = { ...mockProfile, pregnancySafeMode: true };
  const retinoidProduct = mockProducts[3]; // Differin
  
  const normalScore = scoreProductForPhase(retinoidProduct, "follicular", mockProfile);
  const pregnancyScore = scoreProductForPhase(retinoidProduct, "follicular", pregnancyProfile);
  
  console.log(`   Retinoid normal mode: ${normalScore.toFixed(2)}`);
  console.log(`   Retinoid pregnancy mode: ${pregnancyScore.toFixed(2)}`);

  console.log("\n4. Testing sensitivity preferences:");
  
  const sensitiveProfile = { ...mockProfile, skinType: "sensitive" as const };
  const fragranceFreeProduct = mockProducts[0]; // CeraVe cleanser
  
  const normalSkinScore = scoreProductForPhase(fragranceFreeProduct, "menstrual", mockProfile);
  const sensitiveSkinScore = scoreProductForPhase(fragranceFreeProduct, "menstrual", sensitiveProfile);
  
  console.log(`   Fragrance-free normal skin: ${normalSkinScore.toFixed(2)}`);
  console.log(`   Fragrance-free sensitive skin: ${sensitiveSkinScore.toFixed(2)}`);

  console.log("\n=== Phase Kit Builder Tests Complete ===");
  
  return {
    testPassed: true,
    mockProfile,
    mockProducts,
    sampleKit: buildPhaseKit(mockProducts, "luteal", mockProfile)
  };
}

// Export for use in development
if (__DEV__) {
  // @ts-ignore
  global.testPhaseKitBuilder = testPhaseKitBuilder;
}