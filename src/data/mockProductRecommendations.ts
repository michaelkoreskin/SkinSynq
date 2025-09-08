import { RecommendedProduct, RoutineGap } from "../types";

export const mockRecommendedProducts: RecommendedProduct[] = [
  {
    id: "cerave-foaming-cleanser",
    name: "Foaming Facial Cleanser",
    brand: "CeraVe",
    category: "cleanser",
    description: "A gentle, non-comedogenic cleanser that removes makeup and excess oil while maintaining the skin's natural barrier.",
    keyIngredients: ["ceramides", "niacinamide"],
    skinTypes: ["normal", "oily", "combination"],
    skinConcerns: ["acne", "oiliness"],
    price: {
      amount: 12.99,
      currency: "USD"
    },
    rating: 4.5,
    reviewCount: 2847,
    imageUrl: "https://images.example.com/cerave-cleanser.jpg",
    purchaseLinks: [
      {
        retailer: "Amazon",
        url: "https://amazon.com/cerave-foaming-cleanser",
        price: 12.99,
        inStock: true
      },
      {
        retailer: "Target",
        url: "https://target.com/cerave-cleanser",
        price: 13.49,
        inStock: true
      },
      {
        retailer: "CVS",
        url: "https://cvs.com/cerave-cleanser",
        price: 14.99,
        inStock: false
      }
    ],
    isFragranceFree: true,
    isNonComedogenic: true,
    isPregnancySafe: true,
    whyRecommended: [
      "Perfect for your oily T-zone",
      "Contains ceramides to strengthen skin barrier",
      "Gentle enough for daily use"
    ]
  },
  {
    id: "ordinary-niacinamide",
    name: "Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    category: "treatment",
    description: "A high-strength niacinamide serum that reduces the appearance of skin blemishes and congestion.",
    keyIngredients: ["niacinamide", "zinc_pca"],
    skinTypes: ["oily", "combination"],
    skinConcerns: ["acne", "oiliness", "hyperpigmentation"],
    cyclePhases: ["luteal", "menstrual"],
    price: {
      amount: 7.90,
      currency: "USD"
    },
    rating: 4.2,
    reviewCount: 5632,
    imageUrl: "https://images.example.com/ordinary-niacinamide.jpg",
    purchaseLinks: [
      {
        retailer: "Sephora",
        url: "https://sephora.com/ordinary-niacinamide",
        price: 7.90,
        inStock: true
      },
      {
        retailer: "Ulta",
        url: "https://ulta.com/ordinary-niacinamide",
        price: 7.90,
        inStock: true
      }
    ],
    isFragranceFree: true,
    isNonComedogenic: true,
    isPregnancySafe: true,
    whyRecommended: [
      "Ideal for your luteal phase breakouts",
      "Controls oil production",
      "Affordable and effective"
    ]
  },
  {
    id: "neutrogena-hydrogel-moisturizer",
    name: "Hydro Boost Water Gel",
    brand: "Neutrogena",
    category: "moisturizer",
    description: "An oil-free, lightweight gel moisturizer that provides 48-hour hydration for smooth, supple skin.",
    keyIngredients: ["peptides"],
    skinTypes: ["oily", "combination", "normal"],
    skinConcerns: ["dryness"],
    cyclePhases: ["follicular", "ovulatory"],
    price: {
      amount: 18.99,
      currency: "USD"
    },
    rating: 4.3,
    reviewCount: 1924,
    imageUrl: "https://images.example.com/neutrogena-hydrogel.jpg",
    purchaseLinks: [
      {
        retailer: "Amazon",
        url: "https://amazon.com/neutrogena-hydro-boost",
        price: 16.99,
        inStock: true
      },
      {
        retailer: "Walgreens",
        url: "https://walgreens.com/neutrogena-gel",
        price: 18.99,
        inStock: true
      }
    ],
    isFragranceFree: false,
    isNonComedogenic: true,
    isPregnancySafe: true,
    whyRecommended: [
      "Lightweight for your oily skin",
      "Hyaluronic acid boosts hydration",
      "Perfect for your follicular phase"
    ]
  },
  {
    id: "eltamd-uv-clear",
    name: "UV Clear Broad-Spectrum SPF 46",
    brand: "EltaMD",
    category: "spf",
    description: "A lightweight, silky sunscreen that calms and protects sensitive skin types prone to acne and rosacea.",
    keyIngredients: ["niacinamide"],
    skinTypes: ["sensitive", "combination"],
    skinConcerns: ["acne", "sensitivity", "rosacea"],
    price: {
      amount: 37.00,
      currency: "USD"
    },
    rating: 4.6,
    reviewCount: 892,
    imageUrl: "https://images.example.com/eltamd-uv-clear.jpg",
    purchaseLinks: [
      {
        retailer: "Dermstore",
        url: "https://dermstore.com/eltamd-uv-clear",
        price: 37.00,
        inStock: true
      },
      {
        retailer: "Amazon",
        url: "https://amazon.com/eltamd-sunscreen",
        price: 39.99,
        inStock: true
      }
    ],
    isFragranceFree: true,
    isNonComedogenic: true,
    isPregnancySafe: true,
    whyRecommended: [
      "Won't clog pores or cause breakouts",
      "Contains niacinamide for oil control",
      "Dermatologist recommended"
    ]
  },
  {
    id: "paula-choice-bha",
    name: "Skin Perfecting 2% BHA Liquid Exfoliant",
    brand: "Paula's Choice",
    category: "treatment",
    description: "A gentle leave-on exfoliant that unclogs pores, smooths wrinkles, and brightens skin.",
    keyIngredients: ["bha"],
    skinTypes: ["oily", "combination"],
    skinConcerns: ["acne", "oiliness"],
    cyclePhases: ["luteal"],
    price: {
      amount: 32.00,
      currency: "USD"
    },
    rating: 4.4,
    reviewCount: 3156,
    imageUrl: "https://images.example.com/paula-choice-bha.jpg",
    purchaseLinks: [
      {
        retailer: "Paula's Choice",
        url: "https://paulaschoice.com/bha-exfoliant",
        price: 32.00,
        inStock: true
      },
      {
        retailer: "Sephora",
        url: "https://sephora.com/paula-choice-bha",
        price: 32.00,
        inStock: true
      }
    ],
    isFragranceFree: true,
    isNonComedogenic: true,
    isPregnancySafe: false,
    whyRecommended: [
      "Perfect for your acne-prone skin",
      "Helps with luteal phase breakouts",
      "Unclogs pores effectively"
    ]
  },
  {
    id: "la-roche-posay-retinol",
    name: "Redermic R Anti-Aging Concentrate",
    brand: "La Roche-Posay",
    category: "treatment",
    description: "An intensive anti-aging treatment with pure retinol to reduce visible signs of aging.",
    keyIngredients: ["retinoid"],
    skinTypes: ["normal", "dry", "combination"],
    skinConcerns: ["aging", "hyperpigmentation"],
    cyclePhases: ["follicular"],
    price: {
      amount: 42.99,
      currency: "USD"
    },
    rating: 4.1,
    reviewCount: 687,
    imageUrl: "https://images.example.com/lrp-retinol.jpg",
    purchaseLinks: [
      {
        retailer: "CVS",
        url: "https://cvs.com/la-roche-posay-retinol",
        price: 42.99,
        inStock: true
      },
      {
        retailer: "Amazon",
        url: "https://amazon.com/lrp-retinol",
        price: 38.99,
        inStock: true
      }
    ],
    isFragranceFree: true,
    isNonComedogenic: true,
    isPregnancySafe: false,
    whyRecommended: [
      "Great for anti-aging benefits",
      "Use during follicular phase for best tolerance",
      "Pharmacy-grade quality"
    ]
  }
];

export const analyzeRoutineGaps = (userProducts: any[], userProfile: any, currentPhase?: string): RoutineGap[] => {
  const gaps: RoutineGap[] = [];
  const productSteps = userProducts.map(p => p.step);
  
  // Check for missing essential steps
  if (!productSteps.includes("cleanser")) {
    gaps.push({
      step: "cleanser",
      priority: "high",
      reason: "A gentle cleanser is essential for removing dirt, oil, and makeup daily.",
      recommendedProducts: ["cerave-foaming-cleanser"]
    });
  }
  
  if (!productSteps.includes("moisturizer")) {
    gaps.push({
      step: "moisturizer",
      priority: "high",
      reason: "Moisturizer helps maintain your skin barrier and prevents dehydration.",
      recommendedProducts: ["neutrogena-hydrogel-moisturizer"]
    });
  }
  
  if (!productSteps.includes("spf")) {
    gaps.push({
      step: "spf",
      priority: "high",
      reason: "Daily SPF is crucial for preventing premature aging and protecting your skin.",
      recommendedProducts: ["eltamd-uv-clear"]
    });
  }
  
  // Check for treatment gaps based on skin concerns and cycle phase
  const hasActiveIngredients = userProducts.some(p => p.actives && p.actives.length > 0);
  const hasAcneTreatment = userProducts.some(p => p.actives && (p.actives.includes("bha") || p.actives.includes("niacinamide")));
  const hasAntiAging = userProducts.some(p => p.actives && (p.actives.includes("retinoid") || p.actives.includes("vitc")));
  
  if (!hasActiveIngredients && userProfile?.skinConcerns?.includes("acne")) {
    gaps.push({
      step: "treatment",
      priority: "medium",
      reason: "Active ingredients can help target your acne concerns, especially during hormonal phases.",
      recommendedProducts: ["ordinary-niacinamide", "paula-choice-bha"]
    });
  }
  
  // Phase-specific recommendations
  if (currentPhase === "luteal" && !hasAcneTreatment && userProfile?.skinConcerns?.includes("acne")) {
    gaps.push({
      step: "treatment",
      priority: "high",
      reason: "Your luteal phase may trigger breakouts. Consider oil-control treatments.",
      recommendedProducts: ["ordinary-niacinamide", "paula-choice-bha"]
    });
  }
  
  if (currentPhase === "follicular" && !hasAntiAging && userProfile?.skinConcerns?.includes("aging")) {
    gaps.push({
      step: "treatment",
      priority: "medium",
      reason: "Follicular phase is ideal for introducing stronger actives like retinol.",
      recommendedProducts: ["la-roche-posay-retinol"]
    });
  }
  
  return gaps;
};

export const getRecommendationsForUser = (userProfile: any, currentPhase?: string): RecommendedProduct[] => {
  let filteredProducts = mockRecommendedProducts.filter(product => {
    // Filter by skin type
    if (userProfile?.skinType && !product.skinTypes.includes(userProfile.skinType)) {
      return false;
    }
    
    // Filter by skin concerns
    if (userProfile?.skinConcerns && userProfile.skinConcerns.length > 0) {
      const hasMatchingConcern = product.skinConcerns.some(concern => 
        userProfile.skinConcerns.includes(concern)
      );
      if (!hasMatchingConcern) return false;
    }
    
    // Filter by preferences
    if (userProfile?.fragranceFreePreferred && !product.isFragranceFree) {
      return false;
    }
    
    if (userProfile?.pregnancySafeMode && !product.isPregnancySafe) {
      return false;
    }
    
    return true;
  });

  // Prioritize products that match current cycle phase
  if (currentPhase) {
    filteredProducts = filteredProducts.sort((a, b) => {
      const aMatchesPhase = a.cyclePhases?.includes(currentPhase as any) ? 1 : 0;
      const bMatchesPhase = b.cyclePhases?.includes(currentPhase as any) ? 1 : 0;
      
      // Products matching current phase come first
      if (aMatchesPhase !== bMatchesPhase) {
        return bMatchesPhase - aMatchesPhase;
      }
      
      // Then sort by rating
      return b.rating - a.rating;
    });
  }
  
  return filteredProducts;
};