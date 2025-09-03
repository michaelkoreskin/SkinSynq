import { ShelfProduct } from "../types";

// Test function to verify shelf logic works correctly
export function testShelfLogic() {
  console.log("=== Testing Shelf Logic ===");
  
  // Mock products for testing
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
      dateAdded: "2024-01-01T00:00:00.000Z",
      notes: "Gentle daily cleanser, works well for sensitive skin"
    },
    {
      id: "2",
      brand: "The Ordinary",
      name: "Niacinamide 10% + Zinc 1%",
      step: "treatment",
      actives: ["niacinamide", "zinc_pca"],
      strength: "10% Niacinamide, 1% Zinc",
      fragranceFree: true,
      nonComedogenic: true,
      pregnancySafe: true,
      dateAdded: "2024-01-02T00:00:00.000Z",
      notes: "Use in PM, helps with oil control"
    },
    {
      id: "3",
      brand: "Neutrogena",
      name: "Ultra Sheer Dry-Touch Sunscreen SPF 30",
      step: "spf",
      actives: [],
      strength: "SPF 30",
      fragranceFree: false,
      nonComedogenic: true,
      pregnancySafe: true,
      dateAdded: "2024-01-03T00:00:00.000Z"
    }
  ];
  
  console.log("1. Mock products created:", mockProducts.length);
  
  // Test filtering by step
  const cleansers = mockProducts.filter(p => p.step === "cleanser");
  const treatments = mockProducts.filter(p => p.step === "treatment");
  const spfProducts = mockProducts.filter(p => p.step === "spf");
  
  console.log("2. Products by step:");
  console.log(`   Cleansers: ${cleansers.length}`);
  console.log(`   Treatments: ${treatments.length}`);
  console.log(`   SPF: ${spfProducts.length}`);
  
  // Test filtering by actives
  const niacinamideProducts = mockProducts.filter(p => p.actives.includes("niacinamide"));
  const ceramideProducts = mockProducts.filter(p => p.actives.includes("ceramides"));
  
  console.log("3. Products by actives:");
  console.log(`   Niacinamide: ${niacinamideProducts.length}`);
  console.log(`   Ceramides: ${ceramideProducts.length}`);
  
  // Test filtering by flags
  const fragranceFreeProducts = mockProducts.filter(p => p.fragranceFree);
  const pregnancySafeProducts = mockProducts.filter(p => p.pregnancySafe);
  
  console.log("4. Products by flags:");
  console.log(`   Fragrance-free: ${fragranceFreeProducts.length}`);
  console.log(`   Pregnancy-safe: ${pregnancySafeProducts.length}`);
  
  // Test search functionality
  const searchQuery = "ordinary";
  const searchResults = mockProducts.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.actives.some(active => active.toLowerCase().includes(searchQuery.toLowerCase())) ||
    p.notes?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  console.log(`5. Search results for "${searchQuery}": ${searchResults.length}`);
  
  console.log("\n=== Shelf Logic Tests Complete ===");
  
  return {
    totalProducts: mockProducts.length,
    productsByStep: { cleansers: cleansers.length, treatments: treatments.length, spf: spfProducts.length },
    productsByActives: { niacinamide: niacinamideProducts.length, ceramides: ceramideProducts.length },
    productsByFlags: { fragranceFree: fragranceFreeProducts.length, pregnancySafe: pregnancySafeProducts.length },
    searchResults: searchResults.length
  };
}

// Export for use in development
if (__DEV__) {
  // @ts-ignore
  global.testShelfLogic = testShelfLogic;
}