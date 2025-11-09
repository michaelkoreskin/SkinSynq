import Fuse from "fuse.js";
import { ActiveIngredient, ProductStep } from "../types";
import { convertExternalProductsToDatabase } from "../utils/productSearch";

export interface ProductDatabaseEntry {
  id: string;
  brand: string;
  name: string;
  category: ProductStep;
  actives: ActiveIngredient[];
  description: string;
  price: string;
  fragranceFree: boolean;
  nonComedogenic: boolean;
  pregnancySafe: boolean;
  keyBenefits: string[];
  // Additional fields for better search
  searchTerms?: string; // Combined search terms for fuzzy matching
}

// Base product database
const BASE_PRODUCT_DATABASE: ProductDatabaseEntry[] = [
  // CLEANSERS
  {
    id: "cleanse-001",
    brand: "CeraVe",
    name: "Hydrating Cleanser",
    category: "cleanser",
    actives: ["ceramides"],
    description: "A gentle, non-foaming cleanser that removes makeup and impurities without stripping skin's natural moisture barrier.",
    price: "$15",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Gentle cleansing", "Barrier repair", "Hydrating"],
  },
  {
    id: "cleanse-002",
    brand: "CeraVe",
    name: "Foaming Facial Cleanser",
    category: "cleanser",
    actives: ["ceramides"],
    description: "A foaming gel cleanser that removes excess oil and refreshes skin while maintaining the protective barrier.",
    price: "$15",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Oil control", "Deep cleansing", "Refreshing"],
  },
  {
    id: "cleanse-003",
    brand: "La Roche-Posay",
    name: "Toleriane Hydrating Gentle Cleanser",
    category: "cleanser",
    actives: ["ceramides"],
    description: "An ultra-gentle cleanser for sensitive skin that removes makeup and impurities while soothing and hydrating.",
    price: "$17",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Sensitive skin", "Soothing", "Gentle"],
  },
  {
    id: "cleanse-004",
    brand: "Cetaphil",
    name: "Gentle Skin Cleanser",
    category: "cleanser",
    actives: [],
    description: "A mild, soap-free formula that cleanses without irritation or dryness. Suitable for all skin types.",
    price: "$14",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Ultra-gentle", "Non-irritating", "All skin types"],
  },
  {
    id: "cleanse-005",
    brand: "Youth to the People",
    name: "Superfood Cleanser",
    category: "cleanser",
    actives: [],
    description: "A pH-balanced gel cleanser packed with cold-pressed antioxidants that gently removes makeup, dirt, and SPF.",
    price: "$38",
    fragranceFree: false,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Antioxidant-rich", "pH-balanced", "Gentle"],
  },

  // TREATMENTS - RETINOIDS
  {
    id: "treat-001",
    brand: "The Ordinary",
    name: "Retinol 0.5% in Squalane",
    category: "treatment",
    actives: ["retinoid", "squalane"],
    description: "A moderate-strength retinol serum that targets signs of aging and uneven texture while minimizing irritation.",
    price: "$7",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["Anti-aging", "Texture improvement", "Affordable"],
  },
  {
    id: "treat-002",
    brand: "The Ordinary",
    name: "Retinol 1% in Squalane",
    category: "treatment",
    actives: ["retinoid", "squalane"],
    description: "A high-strength retinol for experienced users targeting advanced signs of aging and texture concerns.",
    price: "$7",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["High-strength", "Advanced anti-aging", "Budget-friendly"],
  },
  {
    id: "treat-003",
    brand: "Drunk Elephant",
    name: "A-Passioni Retinol Cream",
    category: "treatment",
    actives: ["retinoid", "peptides"],
    description: "A vegan retinol cream that supports skin's natural renewal cycle while being less irritating than traditional formulas.",
    price: "$74",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["Vegan formula", "Less irritation", "Peptide support"],
  },
  {
    id: "treat-004",
    brand: "Differin",
    name: "Adapalene Gel 0.1%",
    category: "treatment",
    actives: ["retinoid"],
    description: "The only FDA-approved over-the-counter retinoid for acne. Clears breakouts and prevents new ones from forming.",
    price: "$16",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["FDA-approved for acne", "Prescription-strength", "Affordable"],
  },

  // TREATMENTS - AHA
  {
    id: "treat-005",
    brand: "Paula's Choice",
    name: "8% AHA Gel Exfoliant",
    category: "treatment",
    actives: ["aha"],
    description: "A leave-on AHA exfoliant that gently removes dead skin cells, revealing brighter, smoother skin.",
    price: "$32",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Brightening", "Smoothing", "Gentle exfoliation"],
  },
  {
    id: "treat-006",
    brand: "The Ordinary",
    name: "Lactic Acid 10% + HA",
    category: "treatment",
    actives: ["aha"],
    description: "A mild exfoliating serum with lactic acid that brightens and evens tone while hydrating with hyaluronic acid.",
    price: "$8",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Mild exfoliation", "Brightening", "Hydrating"],
  },
  {
    id: "treat-007",
    brand: "Drunk Elephant",
    name: "T.L.C. Framboos Glycolic Night Serum",
    category: "treatment",
    actives: ["aha", "bha"],
    description: "A potent AHA/BHA blend that resurfaces skin overnight for a radiant, youthful glow.",
    price: "$90",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["Overnight resurfacing", "Multi-acid blend", "Radiance"],
  },

  // TREATMENTS - BHA
  {
    id: "treat-008",
    brand: "Paula's Choice",
    name: "2% BHA Liquid Exfoliant",
    category: "treatment",
    actives: ["bha"],
    description: "The cult-favorite salicylic acid treatment that unclogs pores, reduces blackheads, and smooths skin texture.",
    price: "$32",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["Unclog pores", "Reduce blackheads", "Oil control"],
  },
  {
    id: "treat-009",
    brand: "The INKEY List",
    name: "Beta Hydroxy Acid Serum",
    category: "treatment",
    actives: ["bha"],
    description: "A 2% salicylic acid serum that targets congestion and blemishes while being gentle on skin.",
    price: "$12",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["Affordable", "Blemish control", "Gentle formula"],
  },
  {
    id: "treat-010",
    brand: "Cosrx",
    name: "BHA Blackhead Power Liquid",
    category: "treatment",
    actives: ["bha"],
    description: "A Korean beauty favorite with betaine salicylate that gently exfoliates and clears pores.",
    price: "$25",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["Blackhead removal", "Gentle", "K-beauty"],
  },

  // TREATMENTS - VITAMIN C
  {
    id: "treat-011",
    brand: "SkinCeuticals",
    name: "C E Ferulic",
    category: "treatment",
    actives: ["vitc"],
    description: "The gold standard vitamin C serum with 15% L-ascorbic acid, vitamin E, and ferulic acid for maximum antioxidant protection.",
    price: "$169",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Gold standard", "Maximum protection", "Brightening"],
  },
  {
    id: "treat-012",
    brand: "Timeless",
    name: "20% Vitamin C + E Ferulic Acid Serum",
    category: "treatment",
    actives: ["vitc"],
    description: "A high-potency vitamin C serum similar to high-end formulas but at a fraction of the price.",
    price: "$26",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Budget-friendly", "High potency", "Brightening"],
  },
  {
    id: "treat-013",
    brand: "The Ordinary",
    name: "Ascorbyl Glucoside Solution 12%",
    category: "treatment",
    actives: ["vitc"],
    description: "A gentle, water-soluble vitamin C derivative that brightens without irritation.",
    price: "$9",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Gentle", "Affordable", "No irritation"],
  },

  // TREATMENTS - NIACINAMIDE
  {
    id: "treat-014",
    brand: "The Ordinary",
    name: "Niacinamide 10% + Zinc 1%",
    category: "treatment",
    actives: ["niacinamide", "zinc_pca"],
    description: "A high-strength niacinamide serum that reduces blemishes, minimizes pores, and controls oil production.",
    price: "$6",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Oil control", "Pore minimizing", "Affordable"],
  },
  {
    id: "treat-015",
    brand: "Paula's Choice",
    name: "10% Niacinamide Booster",
    category: "treatment",
    actives: ["niacinamide"],
    description: "A versatile niacinamide concentrate that can be used alone or mixed with other products to minimize pores and even tone.",
    price: "$49",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Versatile", "Pore refining", "Even tone"],
  },
  {
    id: "treat-016",
    brand: "Good Molecules",
    name: "Niacinamide Serum",
    category: "treatment",
    actives: ["niacinamide"],
    description: "A 10% niacinamide serum that addresses uneven tone, enlarged pores, and dullness.",
    price: "$6",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Budget-friendly", "Brightening", "Pore care"],
  },

  // TREATMENTS - AZELAIC ACID
  {
    id: "treat-017",
    brand: "The Ordinary",
    name: "Azelaic Acid Suspension 10%",
    category: "treatment",
    actives: ["azelaic"],
    description: "A brightening and blemish-fighting formula that addresses multiple skin concerns without irritation.",
    price: "$9",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Multi-tasking", "Gentle", "Brightening"],
  },
  {
    id: "treat-018",
    brand: "Paula's Choice",
    name: "10% Azelaic Acid Booster",
    category: "treatment",
    actives: ["azelaic"],
    description: "A lightweight gel-cream that reduces the appearance of blemishes and evens skin tone.",
    price: "$39",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Lightweight", "Blemish-fighting", "Even tone"],
  },

  // TREATMENTS - BENZOYL PEROXIDE
  {
    id: "treat-019",
    brand: "Neutrogena",
    name: "Rapid Clear Spot Gel",
    category: "treatment",
    actives: ["bpo"],
    description: "A fast-acting benzoyl peroxide gel that targets breakouts and prevents new ones from forming.",
    price: "$8",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["Fast-acting", "Affordable", "Targeted treatment"],
  },
  {
    id: "treat-020",
    brand: "La Roche-Posay",
    name: "Effaclar Duo Dual Action Acne Treatment",
    category: "treatment",
    actives: ["bpo"],
    description: "A dual-action formula with benzoyl peroxide that clears acne and reduces marks.",
    price: "$24",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["Dual action", "Mark reduction", "Dermatologist-tested"],
  },

  // MOISTURIZERS
  {
    id: "moist-001",
    brand: "CeraVe",
    name: "Moisturizing Cream",
    category: "moisturizer",
    actives: ["ceramides"],
    description: "A rich, non-greasy cream that provides 24-hour hydration and helps restore the skin's protective barrier.",
    price: "$19",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["24-hour hydration", "Barrier repair", "Rich texture"],
  },
  {
    id: "moist-002",
    brand: "Neutrogena",
    name: "Hydro Boost Water Gel",
    category: "moisturizer",
    actives: [],
    description: "A lightweight, oil-free gel-cream that provides intense hydration with hyaluronic acid.",
    price: "$19",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Lightweight", "Oil-free", "Intense hydration"],
  },
  {
    id: "moist-003",
    brand: "La Roche-Posay",
    name: "Cicaplast Baume B5",
    category: "moisturizer",
    actives: ["ceramides"],
    description: "A soothing, multi-purpose balm that repairs and protects sensitive, irritated, or compromised skin.",
    price: "$18",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Soothing", "Repairing", "Multi-purpose"],
  },
  {
    id: "moist-004",
    brand: "First Aid Beauty",
    name: "Ultra Repair Cream",
    category: "moisturizer",
    actives: ["ceramides"],
    description: "An intensive moisturizer that relieves dry, distressed skin and eczema with colloidal oatmeal.",
    price: "$38",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Eczema relief", "Intensive hydration", "Soothing"],
  },
  {
    id: "moist-005",
    brand: "The Ordinary",
    name: "Natural Moisturizing Factors + HA",
    category: "moisturizer",
    actives: ["peptides"],
    description: "A lightweight cream that mimics skin's natural moisturizing factors for healthy hydration.",
    price: "$8",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Lightweight", "Natural formula", "Budget-friendly"],
  },
  {
    id: "moist-006",
    brand: "Drunk Elephant",
    name: "Protini Polypeptide Cream",
    category: "moisturizer",
    actives: ["peptides"],
    description: "A protein moisturizer that combines signal peptides, growth factors, and amino acids for firmer, revived skin.",
    price: "$68",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Peptide-rich", "Firming", "Luxe formula"],
  },
  {
    id: "moist-007",
    brand: "Cetaphil",
    name: "Daily Facial Moisturizer SPF 15",
    category: "moisturizer",
    actives: [],
    description: "A lightweight daily moisturizer with SPF 15 that hydrates and protects without clogging pores.",
    price: "$15",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Lightweight", "SPF included", "Affordable"],
  },
  {
    id: "moist-008",
    brand: "The INKEY List",
    name: "Peptide Moisturizer",
    category: "moisturizer",
    actives: ["peptides"],
    description: "A lightweight hydrating gel-cream with peptides that plumps and improves skin elasticity.",
    price: "$16",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Lightweight gel", "Peptides", "Budget-friendly"],
  },

  // SPF
  {
    id: "spf-001",
    brand: "La Roche-Posay",
    name: "Anthelios Melt-In Milk SPF 60",
    category: "spf",
    actives: [],
    description: "A lightweight, fast-absorbing sunscreen with broad-spectrum SPF 60 that leaves no white cast.",
    price: "$36",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["No white cast", "Lightweight", "High protection"],
  },
  {
    id: "spf-002",
    brand: "EltaMD",
    name: "UV Clear Broad-Spectrum SPF 46",
    category: "spf",
    actives: ["niacinamide"],
    description: "A lightweight, oil-free sunscreen with niacinamide that's ideal for acne-prone and sensitive skin.",
    price: "$39",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Oil-free", "Niacinamide", "Acne-safe"],
  },
  {
    id: "spf-003",
    brand: "CeraVe",
    name: "Hydrating Mineral Sunscreen SPF 30",
    category: "spf",
    actives: ["ceramides"],
    description: "A mineral sunscreen with zinc oxide and titanium dioxide that hydrates while protecting.",
    price: "$16",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Mineral formula", "Hydrating", "Affordable"],
  },
  {
    id: "spf-004",
    brand: "Supergoop!",
    name: "Unseen Sunscreen SPF 40",
    category: "spf",
    actives: [],
    description: "An invisible, weightless sunscreen with SPF 40 that primes skin for makeup and controls oil.",
    price: "$36",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Invisible", "Primer", "Oil control"],
  },
  {
    id: "spf-005",
    brand: "Neutrogena",
    name: "Ultra Sheer Dry-Touch SPF 55",
    category: "spf",
    actives: [],
    description: "A lightweight, non-greasy sunscreen with dry-touch technology that provides powerful sun protection.",
    price: "$12",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Dry-touch", "Non-greasy", "Budget-friendly"],
  },
  {
    id: "spf-006",
    brand: "Black Girl Sunscreen",
    name: "Make It Matte SPF 45",
    category: "spf",
    actives: [],
    description: "A transparent, matte-finish sunscreen formulated for melanin-rich skin that leaves no white residue.",
    price: "$20",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["No white cast", "Matte finish", "Melanin-friendly"],
  },
  {
    id: "spf-007",
    brand: "Drunk Elephant",
    name: "Umbra Sheer Physical Daily Defense SPF 30",
    category: "spf",
    actives: [],
    description: "A mineral sunscreen with antioxidants that provides sheer, breathable protection without white cast.",
    price: "$38",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Mineral", "Antioxidants", "Sheer finish"],
  },

  // Additional Popular Brands
  {
    id: "treat-021",
    brand: "Medicube",
    name: "AGE-R Booster Pro",
    category: "treatment",
    actives: ["peptides", "niacinamide"],
    description: "A professional-grade device serum that helps improve skin texture and firmness with peptides and niacinamide.",
    price: "$89",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Firming", "Texture improvement", "Professional-grade"],
  },
  {
    id: "treat-022",
    brand: "Medicube",
    name: "Zero Pore Pad 2.0",
    category: "treatment",
    actives: ["bha", "aha"],
    description: "Dual-sided exfoliating pads with BHA and AHA that clear pores and smooth skin texture.",
    price: "$28",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    keyBenefits: ["Pore clearing", "Exfoliation", "Convenient pads"],
  },
  {
    id: "cleanse-006",
    brand: "Medicube",
    name: "Deep Vita C Pads",
    category: "cleanser",
    actives: ["vitc"],
    description: "Vitamin C-infused cleansing pads that brighten and refresh skin while gently exfoliating.",
    price: "$24",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Brightening", "Convenient", "Vitamin C"],
  },
  {
    id: "treat-023",
    brand: "Beauty of Joseon",
    name: "Glow Serum",
    category: "treatment",
    actives: ["niacinamide"],
    description: "A lightweight serum with propolis and niacinamide that brightens and balances skin.",
    price: "$17",
    fragranceFree: false,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Brightening", "Balancing", "K-beauty favorite"],
  },
  {
    id: "treat-024",
    brand: "Anua",
    name: "Heartleaf 77% Soothing Toner",
    category: "treatment",
    actives: [],
    description: "A gentle, soothing toner with 77% heartleaf extract that calms irritation and hydrates.",
    price: "$19",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    keyBenefits: ["Soothing", "Calming", "Hydrating"],
  },
];

// Merge base database with external products from products.json
const externalProducts = convertExternalProductsToDatabase();
export const PRODUCT_DATABASE: ProductDatabaseEntry[] = [
  ...BASE_PRODUCT_DATABASE,
  ...externalProducts,
];

// Configure Fuse.js for fuzzy search
const fuseOptions = {
  keys: [
    { name: "brand", weight: 2 }, // Brand is most important
    { name: "name", weight: 2 }, // Product name is equally important
    { name: "category", weight: 1 },
    { name: "actives", weight: 1.5 },
    { name: "description", weight: 0.5 },
    { name: "keyBenefits", weight: 0.5 },
  ],
  threshold: 0.4, // 0 = perfect match, 1 = match anything (0.4 is good balance)
  distance: 100, // How far to search for matches
  minMatchCharLength: 2,
  includeScore: true,
  ignoreLocation: true, // Don't penalize matches based on location
};

// Initialize Fuse instance
let fuseInstance: Fuse<ProductDatabaseEntry> | null = null;

function getFuseInstance(): Fuse<ProductDatabaseEntry> {
  if (!fuseInstance) {
    fuseInstance = new Fuse(PRODUCT_DATABASE, fuseOptions);
  }
  return fuseInstance;
}

// Search cache to speed up repeated lookups
interface SearchCache {
  [query: string]: ProductDatabaseEntry[];
}

const searchCache: SearchCache = {};
const CACHE_MAX_SIZE = 50; // Limit cache size

/**
 * Search products with fuzzy matching (supports typos and partial matches)
 * Examples: "Medicube", "medi cube", "cube" will all return Medicube products
 */
export function searchProducts(query: string): ProductDatabaseEntry[] {
  const trimmedQuery = query.trim();

  // Return all products if query is empty
  if (!trimmedQuery) {
    return PRODUCT_DATABASE;
  }

  // Check cache first
  const cacheKey = trimmedQuery.toLowerCase();
  if (searchCache[cacheKey]) {
    return searchCache[cacheKey];
  }

  // Perform fuzzy search using Fuse.js
  const fuse = getFuseInstance();
  const results = fuse.search(trimmedQuery);

  // Extract products from Fuse results
  const matchedProducts = results.map((result) => result.item);

  // Cache the results
  if (Object.keys(searchCache).length >= CACHE_MAX_SIZE) {
    // Clear oldest cache entries when limit reached
    const firstKey = Object.keys(searchCache)[0];
    if (firstKey) {
      delete searchCache[firstKey];
    }
  }
  searchCache[cacheKey] = matchedProducts;

  return matchedProducts;
}

/**
 * Clear search cache (useful for testing or memory management)
 */
export function clearSearchCache(): void {
  Object.keys(searchCache).forEach((key) => delete searchCache[key]);
}

/**
 * Get products by category
 */
export function getProductsByCategory(category: ProductStep): ProductDatabaseEntry[] {
  return PRODUCT_DATABASE.filter((product) => product.category === category);
}

/**
 * Get product by ID
 */
export function getProductById(id: string): ProductDatabaseEntry | undefined {
  return PRODUCT_DATABASE.find((product: ProductDatabaseEntry) => product.id === id);
}

