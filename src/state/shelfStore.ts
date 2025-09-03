import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ShelfProduct, ProductStep, ActiveIngredient } from "../types";

interface ShelfState {
  products: ShelfProduct[];
  addProduct: (product: Omit<ShelfProduct, "id" | "dateAdded">) => void;
  updateProduct: (id: string, updates: Partial<ShelfProduct>) => void;
  deleteProduct: (id: string) => void;
  getProductsByStep: (step: ProductStep) => ShelfProduct[];
  getProductsByActive: (active: ActiveIngredient) => ShelfProduct[];
  markAsUsed: (id: string) => void;
  searchProducts: (query: string) => ShelfProduct[];
  clearShelf: () => void;
}

export const useShelfStore = create<ShelfState>()(
  persist(
    (set, get) => ({
      products: [],
      
      addProduct: (productData) => {
        const newProduct: ShelfProduct = {
          ...productData,
          id: Date.now().toString() + Math.random().toString(36).substring(2, 11),
          dateAdded: new Date().toISOString(),
        };
        
        set((state) => ({
          products: [...state.products, newProduct]
        }));
      },
      
      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, ...updates } : product
          )
        }));
      },
      
      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((product) => product.id !== id)
        }));
      },
      
      getProductsByStep: (step) => {
        return get().products.filter((product) => product.step === step);
      },
      
      getProductsByActive: (active) => {
        return get().products.filter((product) => 
          product.actives.includes(active)
        );
      },
      
      markAsUsed: (id) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id 
              ? { ...product, lastUsed: new Date().toISOString() }
              : product
          )
        }));
      },
      
      searchProducts: (query) => {
        const lowercaseQuery = query.toLowerCase();
        return get().products.filter((product) =>
          product.name.toLowerCase().includes(lowercaseQuery) ||
          product.brand.toLowerCase().includes(lowercaseQuery) ||
          product.actives.some(active => active.toLowerCase().includes(lowercaseQuery)) ||
          product.notes?.toLowerCase().includes(lowercaseQuery)
        );
      },
      
      clearShelf: () => set({ products: [] }),
    }),
    {
      name: "shelf-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);