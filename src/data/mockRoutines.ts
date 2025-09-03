import { Routine, Product } from "../types";

// Mock products database
export const mockProducts: Product[] = [
  // Cleansers
  { id: "cleanser-gentle", name: "Gentle Cream Cleanser", brand: "CeraVe", category: "cleanser", description: "Hydrating cleanser for sensitive skin" },
  { id: "cleanser-foaming", name: "Foaming Facial Cleanser", brand: "CeraVe", category: "cleanser", description: "Deep cleansing for oily skin" },
  { id: "cleanser-oil", name: "Cleansing Oil", brand: "DHC", category: "cleanser", description: "Removes makeup and impurities" },
  
  // Moisturizers
  { id: "moisturizer-light", name: "Daily Facial Moisturizer", brand: "CeraVe", category: "moisturizer", description: "Lightweight hydration with SPF" },
  { id: "moisturizer-rich", name: "PM Facial Moisturizing Lotion", brand: "CeraVe", category: "moisturizer", description: "Rich nighttime hydration" },
  { id: "moisturizer-gel", name: "Dramatically Different Moisturizing Gel", brand: "Clinique", category: "moisturizer", description: "Oil-free hydration" },
  
  // Serums
  { id: "serum-niacinamide", name: "Niacinamide 10% + Zinc 1%", brand: "The Ordinary", category: "serum", description: "Reduces blemishes and congestion" },
  { id: "serum-hyaluronic", name: "Hyaluronic Acid 2% + B5", brand: "The Ordinary", category: "serum", description: "Intense hydration" },
  { id: "serum-vitamin-c", name: "Vitamin C Serum", brand: "Skinceuticals", category: "serum", description: "Antioxidant protection and brightening" },
  { id: "serum-retinol", name: "Retinol 0.5% in Squalane", brand: "The Ordinary", category: "serum", description: "Anti-aging and skin renewal" },
  
  // Sunscreens
  { id: "sunscreen-mineral", name: "Mineral Sunscreen SPF 30", brand: "EltaMD", category: "sunscreen", description: "Broad spectrum protection" },
  { id: "sunscreen-chemical", name: "Ultra Sheer Dry-Touch SPF 55", brand: "Neutrogena", category: "sunscreen", description: "Lightweight sun protection" },
  
  // Treatments
  { id: "treatment-bha", name: "BHA Liquid Exfoliant", brand: "Paula's Choice", category: "treatment", description: "Unclogs pores and smooths skin" },
  { id: "treatment-aha", name: "AHA 30% + BHA 2% Peeling Solution", brand: "The Ordinary", category: "treatment", description: "Weekly exfoliating treatment" },
  { id: "treatment-spot", name: "Spot Treatment", brand: "Mario Badescu", category: "treatment", description: "Targets individual blemishes" },
];

// Generate phase-specific routines
export const generateMockRoutines = (): Routine[] => {
  const routines: Routine[] = [];
  
  // Menstrual Phase (Reboot) - Gentle and soothing
  routines.push({
    id: "menstrual-morning",
    type: "morning",
    phase: "menstrual",
    rationale: "During menstruation, your skin may be more sensitive. Focus on gentle, hydrating products to soothe and protect.",
    steps: [
      { id: "m-am-1", product: mockProducts.find(p => p.id === "cleanser-gentle")!, order: 1, completed: false },
      { id: "m-am-2", product: mockProducts.find(p => p.id === "serum-hyaluronic")!, order: 2, completed: false },
      { id: "m-am-3", product: mockProducts.find(p => p.id === "moisturizer-light")!, order: 3, completed: false },
      { id: "m-am-4", product: mockProducts.find(p => p.id === "sunscreen-mineral")!, order: 4, completed: false },
    ],
  });

  routines.push({
    id: "menstrual-evening",
    type: "evening",
    phase: "menstrual",
    rationale: "Evening routine focuses on repair and hydration while your skin recovers from hormonal changes.",
    steps: [
      { id: "m-pm-1", product: mockProducts.find(p => p.id === "cleanser-oil")!, order: 1, completed: false },
      { id: "m-pm-2", product: mockProducts.find(p => p.id === "cleanser-gentle")!, order: 2, completed: false },
      { id: "m-pm-3", product: mockProducts.find(p => p.id === "serum-hyaluronic")!, order: 3, completed: false },
      { id: "m-pm-4", product: mockProducts.find(p => p.id === "moisturizer-rich")!, order: 4, completed: false },
    ],
  });

  // Follicular Phase (Reset) - Active ingredients
  routines.push({
    id: "follicular-morning",
    type: "morning",
    phase: "follicular",
    rationale: "Rising estrogen makes your skin more resilient. Perfect time to introduce active ingredients and treatments.",
    steps: [
      { id: "f-am-1", product: mockProducts.find(p => p.id === "cleanser-foaming")!, order: 1, completed: false },
      { id: "f-am-2", product: mockProducts.find(p => p.id === "serum-vitamin-c")!, order: 2, completed: false },
      { id: "f-am-3", product: mockProducts.find(p => p.id === "serum-niacinamide")!, order: 3, completed: false },
      { id: "f-am-4", product: mockProducts.find(p => p.id === "moisturizer-gel")!, order: 4, completed: false },
      { id: "f-am-5", product: mockProducts.find(p => p.id === "sunscreen-chemical")!, order: 5, completed: false },
    ],
  });

  routines.push({
    id: "follicular-evening",
    type: "evening",
    phase: "follicular",
    rationale: "Your skin can handle more active ingredients. Incorporate exfoliation and renewal treatments.",
    steps: [
      { id: "f-pm-1", product: mockProducts.find(p => p.id === "cleanser-foaming")!, order: 1, completed: false },
      { id: "f-pm-2", product: mockProducts.find(p => p.id === "treatment-bha")!, order: 2, completed: false },
      { id: "f-pm-3", product: mockProducts.find(p => p.id === "serum-retinol")!, order: 3, completed: false },
      { id: "f-pm-4", product: mockProducts.find(p => p.id === "moisturizer-rich")!, order: 4, completed: false },
    ],
  });

  // Ovulatory Phase (Radiance) - Maintain and protect
  routines.push({
    id: "ovulatory-morning",
    type: "morning",
    phase: "ovulatory",
    rationale: "Your skin is at its peak! Focus on maintaining that natural glow and protecting against environmental damage.",
    steps: [
      { id: "o-am-1", product: mockProducts.find(p => p.id === "cleanser-gentle")!, order: 1, completed: false },
      { id: "o-am-2", product: mockProducts.find(p => p.id === "serum-vitamin-c")!, order: 2, completed: false },
      { id: "o-am-3", product: mockProducts.find(p => p.id === "moisturizer-light")!, order: 3, completed: false },
      { id: "o-am-4", product: mockProducts.find(p => p.id === "sunscreen-mineral")!, order: 4, completed: false },
    ],
  });

  routines.push({
    id: "ovulatory-evening",
    type: "evening",
    phase: "ovulatory",
    rationale: "Keep your routine simple and effective to maintain your skin's natural radiance.",
    steps: [
      { id: "o-pm-1", product: mockProducts.find(p => p.id === "cleanser-oil")!, order: 1, completed: false },
      { id: "o-pm-2", product: mockProducts.find(p => p.id === "cleanser-gentle")!, order: 2, completed: false },
      { id: "o-pm-3", product: mockProducts.find(p => p.id === "serum-hyaluronic")!, order: 3, completed: false },
      { id: "o-pm-4", product: mockProducts.find(p => p.id === "moisturizer-light")!, order: 4, completed: false },
    ],
  });

  // Luteal Phase (Rescue) - Oil control and blemish prevention
  routines.push({
    id: "luteal-morning",
    type: "morning",
    phase: "luteal",
    rationale: "Progesterone can increase oil production and sensitivity. Focus on oil control and blemish prevention.",
    steps: [
      { id: "l-am-1", product: mockProducts.find(p => p.id === "cleanser-foaming")!, order: 1, completed: false },
      { id: "l-am-2", product: mockProducts.find(p => p.id === "serum-niacinamide")!, order: 2, completed: false },
      { id: "l-am-3", product: mockProducts.find(p => p.id === "moisturizer-gel")!, order: 3, completed: false },
      { id: "l-am-4", product: mockProducts.find(p => p.id === "sunscreen-chemical")!, order: 4, completed: false },
    ],
  });

  routines.push({
    id: "luteal-evening",
    type: "evening",
    phase: "luteal",
    rationale: "Address potential breakouts and excess oil while being gentle with potentially sensitive skin.",
    steps: [
      { id: "l-pm-1", product: mockProducts.find(p => p.id === "cleanser-foaming")!, order: 1, completed: false },
      { id: "l-pm-2", product: mockProducts.find(p => p.id === "treatment-bha")!, order: 2, completed: false },
      { id: "l-pm-3", product: mockProducts.find(p => p.id === "serum-niacinamide")!, order: 3, completed: false },
      { id: "l-pm-4", product: mockProducts.find(p => p.id === "treatment-spot")!, order: 4, completed: false },
      { id: "l-pm-5", product: mockProducts.find(p => p.id === "moisturizer-gel")!, order: 5, completed: false },
    ],
  });

  return routines;
};