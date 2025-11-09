import { createClient } from '@supabase/supabase-js';

// Supabase configuration
// These will be set via environment variables in the ENV tab
const supabaseUrl = process.env.EXPO_PUBLIC_VIBECODE_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_VIBECODE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Disable auth persistence for public read-only access
    persistSession: false,
    autoRefreshToken: false,
  },
});

// Database types
export interface MedicubeProduct {
  id: string;
  product_id: string;
  brand: string;
  name: string;
  line_collection: string | null;
  category: string;
  variants: ProductVariant[];
  description: string | null;
  key_claims: string[];
  directions: string | null;
  ingredients_inci: string | null;
  concern_tags: string[];
  images: string[];
  country_site_source: 'US' | 'MY' | 'SG';
  barcode_ids: BarcodeId[];
  last_seen_at: string;
  product_url: string;
  created_at: string;
  updated_at: string;
}

export interface ProductVariant {
  sku: string;
  option_name: string;
  size_weight: string | null;
  price: number;
  sale_price: number | null;
  currency: string;
  in_stock: boolean;
}

export interface BarcodeId {
  type: 'EAN' | 'UPC' | 'GTIN';
  value: string;
}

// Product search with filters
export async function searchProducts(query: string, options?: {
  category?: string;
  line?: string;
  inStockOnly?: boolean;
  limit?: number;
}) {
  let queryBuilder = supabase
    .from('medicube_products')
    .select('*')
    .eq('brand', 'Medicube')
    .order('name', { ascending: true });

  // Search by name or description
  if (query) {
    queryBuilder = queryBuilder.or(`name.ilike.%${query}%,description.ilike.%${query}%`);
  }

  // Filter by category
  if (options?.category) {
    queryBuilder = queryBuilder.eq('category', options.category);
  }

  // Filter by product line
  if (options?.line) {
    queryBuilder = queryBuilder.eq('line_collection', options.line);
  }

  // Limit results
  if (options?.limit) {
    queryBuilder = queryBuilder.limit(options.limit);
  }

  const { data, error } = await queryBuilder;

  if (error) {
    console.error('Supabase search error:', error);
    return [];
  }

  return data as MedicubeProduct[];
}

// Barcode lookup
export async function resolveBarcode(barcode: string) {
  const { data, error } = await supabase
    .from('medicube_products')
    .select('*')
    .contains('barcode_ids', [{ value: barcode }])
    .single();

  if (error) {
    console.error('Barcode lookup error:', error);
    return null;
  }

  return data as MedicubeProduct;
}

// Get product by ID
export async function getProductById(id: string) {
  const { data, error } = await supabase
    .from('medicube_products')
    .select('*')
    .eq('product_id', id)
    .single();

  if (error) {
    console.error('Get product error:', error);
    return null;
  }

  return data as MedicubeProduct;
}

// Get all Medicube products
export async function getAllMedicubeProducts() {
  const { data, error } = await supabase
    .from('medicube_products')
    .select('*')
    .eq('brand', 'Medicube')
    .order('name', { ascending: true });

  if (error) {
    console.error('Get all products error:', error);
    return [];
  }

  return data as MedicubeProduct[];
}

// Get products by category
export async function getProductsByCategory(category: string) {
  const { data, error } = await supabase
    .from('medicube_products')
    .select('*')
    .eq('brand', 'Medicube')
    .eq('category', category)
    .order('name', { ascending: true });

  if (error) {
    console.error('Get products by category error:', error);
    return [];
  }

  return data as MedicubeProduct[];
}

// Get products by line/collection
export async function getProductsByLine(line: string) {
  const { data, error } = await supabase
    .from('medicube_products')
    .select('*')
    .eq('brand', 'Medicube')
    .eq('line_collection', line)
    .order('name', { ascending: true });

  if (error) {
    console.error('Get products by line error:', error);
    return [];
  }

  return data as MedicubeProduct[];
}
