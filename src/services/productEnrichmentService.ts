import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ProductDatabaseEntry } from "../data/productDatabase";
import { ActiveIngredient, ProductStep } from "../types";

// API Configuration
const OPEN_BEAUTY_FACTS_API = "https://world.openbeautyfacts.org/api/v2";
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours
const ZERO_RESULTS_LOG_KEY = "zero-results-queries";

// Types for external APIs
interface OpenBeautyFactsProduct {
  code: string; // Barcode/EAN
  product_name?: string;
  brands?: string;
  categories?: string;
  image_url?: string;
  ingredients_text?: string;
  product_quantity?: string;
}

interface EnrichedProduct extends ProductDatabaseEntry {
  barcode?: string;
  source: "local" | "open_beauty_facts" | "manual";
  lastEnriched?: string;
}

interface CachedSearchResult {
  query: string;
  results: EnrichedProduct[];
  timestamp: number;
}

interface ZeroResultLog {
  query: string;
  timestamp: number;
  attempted: number;
}

/**
 * Product Enrichment Service
 * Handles multi-source product lookups with fallback logic
 */
export class ProductEnrichmentService {
  private cache: Map<string, CachedSearchResult> = new Map();
  private enrichmentQueue: Set<string> = new Set();

  /**
   * Search with multi-source fallback
   * 1. Check local database
   * 2. Check cache
   * 3. Try Open Beauty Facts
   * 4. Log zero results
   */
  async search(
    query: string,
    localProducts: ProductDatabaseEntry[]
  ): Promise<EnrichedProduct[]> {
    const normalizedQuery = this.normalizeQuery(query);

    // Check cache first
    const cached = this.getCached(normalizedQuery);
    if (cached) {
      return cached;
    }

    // Filter local products
    const localResults = this.filterLocalProducts(normalizedQuery, localProducts);

    if (localResults.length > 0) {
      this.cacheResults(normalizedQuery, localResults);
      return localResults;
    }

    // No local results - try remote enrichment
    const enrichedResults = await this.enrichFromRemote(normalizedQuery);

    if (enrichedResults.length > 0) {
      this.cacheResults(normalizedQuery, enrichedResults);
      return enrichedResults;
    }

    // Log zero results for analysis
    await this.logZeroResult(query);

    return [];
  }

  /**
   * Search by barcode (UPC/EAN) with enhanced error handling
   */
  async searchByBarcode(barcode: string): Promise<EnrichedProduct | null> {
    // Check cache
    const cacheKey = `barcode:${barcode}`;
    const cached = this.getCached(cacheKey);
    if (cached && cached.length > 0) {
      console.log(`[Barcode] Cache hit for ${barcode}`);
      return cached[0];
    }

    console.log(`[Barcode] Looking up ${barcode}...`);

    // Try Open Beauty Facts
    try {
      const response = await axios.get(
        `${OPEN_BEAUTY_FACTS_API}/product/${barcode}.json`,
        {
          timeout: 8000, // Increased timeout for better reliability
          headers: {
            'User-Agent': 'Kore-Skincare-App/1.0',
          }
        }
      );

      console.log(`[Barcode] API response status: ${response.data?.status}`);

      if (response.data?.product && response.data.status === 1) {
        const enriched = this.mapOpenBeautyFactsProduct(response.data.product);
        if (enriched) {
          console.log(`[Barcode] Found product: ${enriched.brand} ${enriched.name}`);
          this.cacheResults(cacheKey, [enriched]);
          return enriched;
        }
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error(`[Barcode] API error: ${error.message}`);
        if (error.response?.status === 404) {
          console.log(`[Barcode] Product not found in database`);
        }
      } else {
        console.error("[Barcode] Lookup error:", error);
      }
    }

    // Log failed barcode lookup
    await this.logZeroResult(`barcode:${barcode}`);
    console.log(`[Barcode] No product found for ${barcode}`);

    return null;
  }

  /**
   * Enrich from Open Beauty Facts
   */
  private async enrichFromRemote(query: string): Promise<EnrichedProduct[]> {
    // Prevent duplicate enrichment requests
    if (this.enrichmentQueue.has(query)) {
      return [];
    }

    this.enrichmentQueue.add(query);

    try {
      // Search Open Beauty Facts
      const response = await axios.get(`${OPEN_BEAUTY_FACTS_API}/search`, {
        params: {
          search_terms: query,
          search_simple: 1,
          json: 1,
          page_size: 10,
          fields: "code,product_name,brands,categories,image_url,ingredients_text",
        },
        timeout: 5000,
      });

      if (response.data?.products) {
        const enriched = response.data.products
          .map((p: OpenBeautyFactsProduct) => this.mapOpenBeautyFactsProduct(p))
          .filter((p: EnrichedProduct | null): p is EnrichedProduct => p !== null);

        return enriched;
      }
    } catch (error) {
      console.error("Remote enrichment error:", error);
    } finally {
      this.enrichmentQueue.delete(query);
    }

    return [];
  }

  /**
   * Map Open Beauty Facts product to our schema
   */
  private mapOpenBeautyFactsProduct(
    product: OpenBeautyFactsProduct
  ): EnrichedProduct | null {
    if (!product.product_name || !product.brands) {
      return null;
    }

    // Extract category
    const category = this.inferCategory(product.product_name, product.categories);

    // Extract actives from ingredients
    const actives = this.extractActives(product.ingredients_text || "");

    return {
      id: `obf-${product.code}`,
      brand: product.brands.split(",")[0]?.trim() || "Unknown",
      name: product.product_name,
      category,
      actives,
      description: product.ingredients_text || "Imported from Open Beauty Facts",
      price: "Price varies",
      fragranceFree: this.detectFragranceFree(product.ingredients_text || ""),
      nonComedogenic: false,
      pregnancySafe: false,
      keyBenefits: this.inferBenefits(actives),
      barcode: product.code,
      source: "open_beauty_facts",
      lastEnriched: new Date().toISOString(),
    };
  }

  /**
   * Infer product category from name and categories
   */
  private inferCategory(name: string, categories?: string): ProductStep {
    const lowerName = name.toLowerCase();
    const lowerCat = (categories || "").toLowerCase();

    if (
      lowerName.includes("cleanser") ||
      lowerName.includes("wash") ||
      lowerCat.includes("cleansers")
    ) {
      return "cleanser";
    }

    if (
      lowerName.includes("spf") ||
      lowerName.includes("sunscreen") ||
      lowerName.includes("sun protection") ||
      lowerCat.includes("sunscreens")
    ) {
      return "spf";
    }

    if (
      lowerName.includes("serum") ||
      lowerName.includes("treatment") ||
      lowerName.includes("acid") ||
      lowerName.includes("retinol") ||
      lowerCat.includes("serums") ||
      lowerCat.includes("treatments")
    ) {
      return "treatment";
    }

    return "moisturizer"; // Default
  }

  /**
   * Extract active ingredients from INCI list
   */
  private extractActives(ingredientsText: string): ActiveIngredient[] {
    const actives: ActiveIngredient[] = [];
    const lower = ingredientsText.toLowerCase();

    // Map of keywords to active types
    const activeKeywords: Record<string, ActiveIngredient> = {
      "retinol": "retinoid",
      "retinyl": "retinoid",
      "tretinoin": "retinoid",
      "glycolic acid": "aha",
      "lactic acid": "aha",
      "mandelic acid": "aha",
      "salicylic acid": "bha",
      "azelaic acid": "azelaic",
      "niacinamide": "niacinamide",
      "benzoyl peroxide": "bpo",
      "sulfur": "sulfur",
      "ascorbic acid": "vitc",
      "vitamin c": "vitc",
      "peptide": "peptides",
      "ceramide": "ceramides",
      "squalane": "squalane",
    };

    for (const [keyword, active] of Object.entries(activeKeywords)) {
      if (lower.includes(keyword)) {
        actives.push(active);
      }
    }

    return [...new Set(actives)]; // Remove duplicates
  }

  /**
   * Detect if product is fragrance-free
   */
  private detectFragranceFree(ingredientsText: string): boolean {
    const lower = ingredientsText.toLowerCase();
    return (
      !lower.includes("parfum") &&
      !lower.includes("fragrance") &&
      !lower.includes("perfume")
    );
  }

  /**
   * Infer benefits from actives
   */
  private inferBenefits(actives: ActiveIngredient[]): string[] {
    const benefitsMap: Record<ActiveIngredient, string> = {
      retinoid: "Anti-aging",
      aha: "Exfoliating",
      bha: "Pore clearing",
      azelaic: "Brightening",
      niacinamide: "Oil control",
      bpo: "Acne treatment",
      sulfur: "Acne treatment",
      vitc: "Brightening",
      peptides: "Firming",
      ceramides: "Barrier repair",
      squalane: "Hydrating",
      zinc_pca: "Oil control",
      licorice: "Brightening",
    };

    return actives.map((a) => benefitsMap[a] || "").filter(Boolean);
  }

  /**
   * Filter local products with fuzzy matching
   */
  private filterLocalProducts(
    query: string,
    products: ProductDatabaseEntry[]
  ): EnrichedProduct[] {
    return products
      .filter((p) => {
        const searchable = `${p.brand} ${p.name} ${p.category} ${p.actives.join(" ")}`.toLowerCase();
        return searchable.includes(query);
      })
      .map((p) => ({ ...p, source: "local" as const }));
  }

  /**
   * Normalize query (lowercase, strip punctuation, collapse spaces)
   */
  private normalizeQuery(query: string): string {
    return query
      .toLowerCase()
      .replace(/[^\w\s]/g, "") // Remove punctuation
      .replace(/\s+/g, " ") // Collapse spaces
      .trim();
  }

  /**
   * Get cached results
   */
  private getCached(query: string): EnrichedProduct[] | null {
    const cached = this.cache.get(query);
    if (!cached) return null;

    // Check if cache is expired
    const age = Date.now() - cached.timestamp;
    if (age > CACHE_DURATION) {
      this.cache.delete(query);
      return null;
    }

    return cached.results;
  }

  /**
   * Cache search results
   */
  private cacheResults(query: string, results: EnrichedProduct[]): void {
    this.cache.set(query, {
      query,
      results,
      timestamp: Date.now(),
    });

    // Limit cache size
    if (this.cache.size > 100) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        this.cache.delete(firstKey);
      }
    }
  }

  /**
   * Log zero results for analysis
   */
  private async logZeroResult(query: string): Promise<void> {
    try {
      const existingLog = await AsyncStorage.getItem(ZERO_RESULTS_LOG_KEY);
      const logs: ZeroResultLog[] = existingLog ? JSON.parse(existingLog) : [];

      // Check if query already logged
      const existing = logs.find((l) => l.query === query);
      if (existing) {
        existing.attempted += 1;
        existing.timestamp = Date.now();
      } else {
        logs.push({
          query,
          timestamp: Date.now(),
          attempted: 1,
        });
      }

      // Keep only last 100 logs
      const recentLogs = logs.slice(-100);
      await AsyncStorage.setItem(ZERO_RESULTS_LOG_KEY, JSON.stringify(recentLogs));
    } catch (error) {
      console.error("Error logging zero result:", error);
    }
  }

  /**
   * Get zero result logs for analysis
   */
  async getZeroResultLogs(): Promise<ZeroResultLog[]> {
    try {
      const existingLog = await AsyncStorage.getItem(ZERO_RESULTS_LOG_KEY);
      return existingLog ? JSON.parse(existingLog) : [];
    } catch {
      return [];
    }
  }

  /**
   * Clear all caches
   */
  clearCache(): void {
    this.cache.clear();
    this.enrichmentQueue.clear();
  }
}

// Export singleton instance
export const productEnrichmentService = new ProductEnrichmentService();
