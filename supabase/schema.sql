-- Medicube Products Table
CREATE TABLE IF NOT EXISTS medicube_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id TEXT UNIQUE NOT NULL, -- stable hash of source + slug
  brand TEXT NOT NULL DEFAULT 'Medicube',
  name TEXT NOT NULL,
  line_collection TEXT, -- Zero Pore, Red Line, AGE-R, etc.
  category TEXT NOT NULL, -- cleanser/toner/serum/cream/sunscreen/mask/device
  variants JSONB NOT NULL DEFAULT '[]', -- array of variant objects
  description TEXT,
  key_claims TEXT[] DEFAULT '{}', -- array of benefit strings
  directions TEXT,
  ingredients_inci TEXT, -- full INCI ingredient list
  concern_tags TEXT[] DEFAULT '{}', -- acne, pores, anti-aging, etc.
  images TEXT[] DEFAULT '{}', -- array of image URLs
  country_site_source TEXT NOT NULL, -- US/MY/SG
  barcode_ids JSONB DEFAULT '[]', -- array of {type, value} objects
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  product_url TEXT NOT NULL,
  raw_html_checksum TEXT, -- for debugging/change detection
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for fast lookups
CREATE INDEX IF NOT EXISTS idx_medicube_products_brand ON medicube_products(brand);
CREATE INDEX IF NOT EXISTS idx_medicube_products_category ON medicube_products(category);
CREATE INDEX IF NOT EXISTS idx_medicube_products_line ON medicube_products(line_collection);
CREATE INDEX IF NOT EXISTS idx_medicube_products_name ON medicube_products USING gin(to_tsvector('english', name));
CREATE INDEX IF NOT EXISTS idx_medicube_products_description ON medicube_products USING gin(to_tsvector('english', description));
CREATE INDEX IF NOT EXISTS idx_medicube_products_barcode ON medicube_products USING gin(barcode_ids);
CREATE INDEX IF NOT EXISTS idx_medicube_products_last_seen ON medicube_products(last_seen_at);

-- Crawl logs table
CREATE TABLE IF NOT EXISTS crawl_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crawl_type TEXT NOT NULL, -- full/incremental
  source_site TEXT NOT NULL, -- medicube.us/medicube.my/medicube.sg
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  status TEXT NOT NULL, -- running/completed/failed
  products_found INTEGER DEFAULT 0,
  products_updated INTEGER DEFAULT 0,
  products_new INTEGER DEFAULT 0,
  errors JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Product change history (for audit trail)
CREATE TABLE IF NOT EXISTS product_changes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id TEXT NOT NULL REFERENCES medicube_products(product_id),
  field_name TEXT NOT NULL,
  old_value TEXT,
  new_value TEXT,
  changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Zero result queries (for analytics)
CREATE TABLE IF NOT EXISTS zero_result_queries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  query TEXT NOT NULL,
  query_type TEXT NOT NULL, -- search/barcode
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row Level Security (RLS) - public read access
ALTER TABLE medicube_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON medicube_products FOR SELECT USING (true);

ALTER TABLE crawl_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON crawl_logs FOR SELECT USING (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at
CREATE TRIGGER update_medicube_products_updated_at BEFORE UPDATE ON medicube_products
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to log product changes
CREATE OR REPLACE FUNCTION log_product_changes()
RETURNS TRIGGER AS $$
BEGIN
  -- Log name changes
  IF OLD.name IS DISTINCT FROM NEW.name THEN
    INSERT INTO product_changes (product_id, field_name, old_value, new_value)
    VALUES (NEW.product_id, 'name', OLD.name, NEW.name);
  END IF;

  -- Log price changes (check first variant)
  IF OLD.variants IS DISTINCT FROM NEW.variants THEN
    INSERT INTO product_changes (product_id, field_name, old_value, new_value)
    VALUES (NEW.product_id, 'variants', OLD.variants::TEXT, NEW.variants::TEXT);
  END IF;

  -- Log ingredient changes
  IF OLD.ingredients_inci IS DISTINCT FROM NEW.ingredients_inci THEN
    INSERT INTO product_changes (product_id, field_name, old_value, new_value)
    VALUES (NEW.product_id, 'ingredients_inci', OLD.ingredients_inci, NEW.ingredients_inci);
  END IF;

  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to log changes
CREATE TRIGGER track_product_changes AFTER UPDATE ON medicube_products
FOR EACH ROW EXECUTE FUNCTION log_product_changes();

-- View for easy querying of in-stock products
CREATE OR REPLACE VIEW in_stock_products AS
SELECT
  p.*,
  (
    SELECT COUNT(*)
    FROM jsonb_array_elements(p.variants) AS variant
    WHERE (variant->>'in_stock')::boolean = true
  ) AS in_stock_variant_count
FROM medicube_products p
WHERE EXISTS (
  SELECT 1
  FROM jsonb_array_elements(p.variants) AS variant
  WHERE (variant->>'in_stock')::boolean = true
);

-- View for products missing data
CREATE OR REPLACE VIEW products_missing_data AS
SELECT
  product_id,
  name,
  category,
  CASE WHEN ingredients_inci IS NULL THEN 'missing_ingredients' ELSE NULL END AS missing_ingredients,
  CASE WHEN jsonb_array_length(barcode_ids) = 0 THEN 'missing_barcode' ELSE NULL END AS missing_barcode,
  CASE WHEN description IS NULL THEN 'missing_description' ELSE NULL END AS missing_description,
  last_seen_at
FROM medicube_products
WHERE
  ingredients_inci IS NULL
  OR jsonb_array_length(barcode_ids) = 0
  OR description IS NULL;

-- Comments for documentation
COMMENT ON TABLE medicube_products IS 'Complete Medicube product catalog with variants, ingredients, and barcodes';
COMMENT ON COLUMN medicube_products.product_id IS 'Stable identifier generated from source URL + slug';
COMMENT ON COLUMN medicube_products.variants IS 'Array of product variants with SKU, size, price, stock status';
COMMENT ON COLUMN medicube_products.barcode_ids IS 'Array of barcode objects with type (EAN/UPC/GTIN) and value';
COMMENT ON COLUMN medicube_products.raw_html_checksum IS 'SHA256 hash of source HTML for change detection';
