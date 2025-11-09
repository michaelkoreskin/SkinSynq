import productsData from "../data/products.json";
import { ProductDatabaseEntry } from "../data/productDatabase";
import { ActiveIngredient, ProductStep } from "../types";

// Map product category names from products.json to ProductStep
const categoryToStep: Record<string, ProductStep> = {
  "Cleanser": "cleanser",
  "Serum": "treatment",
  "Treatment": "treatment",
  "Essence": "treatment",
  "Toner": "treatment",
  "Exfoliant": "treatment",
  "Moisturizer": "moisturizer",
  "Sunscreen": "spf",
  "Mask": "treatment",
  "Eye Cream": "treatment",
};

// Map ingredient names to ActiveIngredient types
const ingredientMap: Record<string, ActiveIngredient> = {
  "Retinol": "retinoid",
  "Retinoid": "retinoid",
  "AHA": "aha",
  "Glycolic Acid": "aha",
  "Lactic Acid": "aha",
  "BHA": "bha",
  "Salicylic Acid": "bha",
  "Azelaic Acid": "azelaic",
  "Niacinamide": "niacinamide",
  "Benzoyl Peroxide": "bpo",
  "Sulfur": "sulfur",
  "Vitamin C": "vitc",
  "Peptides": "peptides",
  "Ceramides": "ceramides",
  "Squalane": "squalane",
  "Zinc PCA": "zinc_pca",
  "Licorice": "licorice",
  "Licorice Root": "licorice",
};

// Convert products.json format to ProductDatabaseEntry format
export function convertExternalProductsToDatabase(): ProductDatabaseEntry[] {
  return productsData.map((product: any) => {
    // Map category to step
    const category = categoryToStep[product.category] || "treatment";

    // Map key ingredients to active ingredients
    const actives: ActiveIngredient[] = product.keyIngredients
      .map((ing: string) => {
        // Check for exact matches first
        if (ingredientMap[ing]) {
          return ingredientMap[ing];
        }
        // Check for partial matches
        for (const [key, value] of Object.entries(ingredientMap)) {
          if (ing.toLowerCase().includes(key.toLowerCase())) {
            return value;
          }
        }
        return null;
      })
      .filter((active: ActiveIngredient | null): active is ActiveIngredient => active !== null);

    // Determine product properties (conservative defaults)
    const fragranceFree = product.keyIngredients.some((ing: string) =>
      ing.toLowerCase().includes("fragrance-free")
    );
    const nonComedogenic = product.keyIngredients.some((ing: string) =>
      ing.toLowerCase().includes("non-comedogenic")
    );
    const pregnancySafe = !actives.includes("retinoid") && !actives.includes("bha");

    return {
      id: product.id,
      brand: product.brand,
      name: product.name,
      category,
      actives,
      description: `${product.name} by ${product.brand}. Key ingredients: ${product.keyIngredients.join(", ")}.`,
      price: `$${product.price.toFixed(2)}`,
      fragranceFree,
      nonComedogenic,
      pregnancySafe,
      keyBenefits: product.keyIngredients.slice(0, 3),
      searchTerms: `${product.brand} ${product.name} ${product.keyIngredients.join(" ")}`.toLowerCase(),
    };
  });
}

// Search function for the expanded product database
export function searchProducts(query: string, database: ProductDatabaseEntry[]): ProductDatabaseEntry[] {
  if (!query.trim()) {
    return [];
  }

  const lowerQuery = query.toLowerCase();

  return database.filter(product => {
    // Check if query matches name, brand, or key ingredients
    const nameMatch = product.name.toLowerCase().includes(lowerQuery);
    const brandMatch = product.brand.toLowerCase().includes(lowerQuery);
    const ingredientMatch = product.keyBenefits?.some(benefit =>
      benefit.toLowerCase().includes(lowerQuery)
    );
    const searchTermsMatch = product.searchTerms?.includes(lowerQuery);

    // Check actives
    const activeMatch = product.actives.some(active => {
      const displayName = getActiveIngredientDisplayName(active);
      return displayName.toLowerCase().includes(lowerQuery);
    });

    return nameMatch || brandMatch || ingredientMatch || searchTermsMatch || activeMatch;
  }).slice(0, 50); // Limit to 50 results for performance
}

// Helper to get display names for active ingredients
function getActiveIngredientDisplayName(active: ActiveIngredient): string {
  const displayNames: Record<ActiveIngredient, string> = {
    "retinoid": "Retinol",
    "aha": "AHA",
    "bha": "BHA",
    "azelaic": "Azelaic Acid",
    "niacinamide": "Niacinamide",
    "bpo": "Benzoyl Peroxide",
    "sulfur": "Sulfur",
    "vitc": "Vitamin C",
    "peptides": "Peptides",
    "ceramides": "Ceramides",
    "squalane": "Squalane",
    "zinc_pca": "Zinc PCA",
    "licorice": "Licorice Root",
  };
  return displayNames[active] || active;
}

// Log when no products are found for analytics
export function logMissingQuery(query: string): void {
  console.warn(`[Product Search] No products found for query: "${query}"`);
  // In production, you could send this to analytics
  // analytics.track('product_search_no_results', { query });
}
