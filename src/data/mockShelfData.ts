import { ShelfProduct } from "../types";

export const mockShelfProducts: ShelfProduct[] = [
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
    notes: "Gentle daily cleanser, works well for sensitive skin. Use morning and evening."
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
    notes: "Use in PM only. Helps with oil control and pore appearance. Start with every other day."
  },
  {
    id: "3",
    brand: "Neutrogena",
    name: "Ultra Sheer Dry-Touch Sunscreen",
    step: "spf",
    actives: [],
    strength: "SPF 30",
    fragranceFree: false,
    nonComedogenic: true,
    pregnancySafe: true,
    dateAdded: "2024-01-03T00:00:00.000Z",
    notes: "Daily SPF, reapply every 2 hours when outdoors."
  },
  {
    id: "4",
    brand: "Paula's Choice",
    name: "2% BHA Liquid Exfoliant",
    step: "treatment",
    actives: ["bha"],
    strength: "2% Salicylic Acid",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    dateAdded: "2024-01-04T00:00:00.000Z",
    notes: "Use 2-3 times per week in PM. Great for blackheads and texture."
  },
  {
    id: "5",
    brand: "Vanicream",
    name: "Daily Facial Moisturizer",
    step: "moisturizer",
    actives: ["ceramides"],
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: true,
    dateAdded: "2024-01-05T00:00:00.000Z",
    notes: "Perfect for sensitive skin. Use AM and PM after treatments."
  },
  {
    id: "6",
    brand: "Differin",
    name: "Adapalene Gel 0.1%",
    step: "treatment",
    actives: ["retinoid"],
    strength: "0.1% Adapalene",
    fragranceFree: true,
    nonComedogenic: true,
    pregnancySafe: false,
    dateAdded: "2024-01-06T00:00:00.000Z",
    notes: "Start with 2x per week, gradually increase. Use only in PM with moisturizer."
  }
];

// Function to populate shelf with mock data (for testing)
export function populateShelfWithMockData(addProduct: (product: Omit<ShelfProduct, "id" | "dateAdded">) => void) {
  mockShelfProducts.forEach(product => {
    const { id, dateAdded, ...productData } = product;
    addProduct(productData);
  });
}