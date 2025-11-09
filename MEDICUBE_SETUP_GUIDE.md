# Medicube Product Catalog System - Setup Guide

This guide explains how to set up and deploy the complete Medicube product catalog system with web scraping, barcode lookup, and real-time product database.

## Architecture Overview

**Frontend (React Native Mobile App)**
- Fetches product data from Supabase database
- Barcode scanning with real-time lookup
- Product search with fuzzy matching
- Offline-capable with local caching

**Backend (Supabase + Edge Functions)**
- PostgreSQL database with full product catalog
- Scheduled crawlers (daily/weekly)
- Barcode resolution API
- Product search API with full-text search

**Data Pipeline**
- Web scrapers for medicube.us, medicube.my, themedicube.com.sg
- Deduplication and normalization
- Change detection and audit logging
- GS1 barcode verification (optional)

---

## Step 1: Set Up Supabase Project

### 1.1 Create Supabase Account
1. Go to https://supabase.com
2. Sign up for a free account
3. Create a new project (name it "kore-skincare" or similar)
4. Note down your project URL and anon key

### 1.2 Run Database Schema
1. In Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `/supabase/schema.sql`
4. Paste and run the query
5. Verify tables created: `medicube_products`, `crawl_logs`, `product_changes`, `zero_result_queries`

### 1.3 Configure Environment Variables
In the Vibecode app's **ENV tab**, add:
```
EXPO_PUBLIC_VIBECODE_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_VIBECODE_SUPABASE_ANON_KEY=your-anon-key-here
```

---

## Step 2: Deploy Web Scraper as Edge Function

### 2.1 Install Supabase CLI
```bash
npm install -g supabase
supabase login
```

### 2.2 Initialize Supabase Functions
```bash
cd /home/user/workspace
supabase init
supabase functions new medicube-crawler
```

### 2.3 Create Edge Function
Create `/supabase/functions/medicube-crawler/index.ts`:

```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// Import scraper (you'll need to adapt it for Deno)
import { crawlAllSites, deduplicateProducts } from '../../../src/services/medicubeScraper.ts'

serve(async (req) => {
  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Start crawl
    console.log('Starting Medicube product crawl...')

    const crawlLog = await supabaseClient
      .from('crawl_logs')
      .insert({
        crawl_type: 'full',
        source_site: 'all',
        status: 'running',
      })
      .select()
      .single()

    // Crawl all sites
    const products = await crawlAllSites()
    const deduped = deduplicateProducts(products)

    console.log(`Found ${deduped.length} unique products`)

    // Upsert products
    let newCount = 0
    let updatedCount = 0

    for (const product of deduped) {
      const { data: existing } = await supabaseClient
        .from('medicube_products')
        .select('id, raw_html_checksum')
        .eq('product_id', product.product_id)
        .single()

      if (!existing) {
        await supabaseClient.from('medicube_products').insert(product)
        newCount++
      } else if (existing.raw_html_checksum !== product.raw_html_checksum) {
        await supabaseClient
          .from('medicube_products')
          .update({ ...product, updated_at: new Date().toISOString() })
          .eq('id', existing.id)
        updatedCount++
      }
    }

    // Update crawl log
    await supabaseClient
      .from('crawl_logs')
      .update({
        status: 'completed',
        completed_at: new Date().toISOString(),
        products_found: deduped.length,
        products_new: newCount,
        products_updated: updatedCount,
      })
      .eq('id', crawlLog.data.id)

    return new Response(
      JSON.stringify({
        success: true,
        products_found: deduped.length,
        new: newCount,
        updated: updatedCount,
      }),
      { headers: { 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    console.error('Crawl error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
})
```

### 2.4 Deploy Function
```bash
supabase functions deploy medicube-crawler
```

---

## Step 3: Set Up Scheduled Crawling

### 3.1 Using Supabase Cron (Recommended)
In Supabase SQL Editor, run:

```sql
-- Daily incremental crawl at 2 AM UTC
SELECT cron.schedule(
  'medicube-daily-crawl',
  '0 2 * * *',
  $$
  SELECT net.http_post(
    url := 'https://your-project.supabase.co/functions/v1/medicube-crawler',
    headers := '{"Authorization": "Bearer YOUR_SERVICE_ROLE_KEY"}'::jsonb
  )
  $$
);

-- Weekly full crawl on Sundays at 3 AM UTC
SELECT cron.schedule(
  'medicube-weekly-full-crawl',
  '0 3 * * 0',
  $$
  SELECT net.http_post(
    url := 'https://your-project.supabase.co/functions/v1/medicube-crawler',
    headers := '{"Authorization": "Bearer YOUR_SERVICE_ROLE_KEY"}'::jsonb,
    body := '{"type": "full"}'::jsonb
  )
  $$
);
```

### 3.2 Alternative: External Cron Service
Use services like:
- **GitHub Actions** (free for public repos)
- **EasyCron** (free tier available)
- **Render Cron Jobs** (free tier)

Example GitHub Actions workflow (`.github/workflows/medicube-crawl.yml`):
```yaml
name: Medicube Product Crawl

on:
  schedule:
    - cron: '0 2 * * *' # Daily at 2 AM UTC
  workflow_dispatch: # Manual trigger

jobs:
  crawl:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Supabase Function
        run: |
          curl -X POST \
            https://your-project.supabase.co/functions/v1/medicube-crawler \
            -H "Authorization: Bearer ${{ secrets.SUPABASE_SERVICE_ROLE_KEY }}"
```

---

## Step 4: Seed Initial Data

### 4.1 Manual Seed from JSON
You can seed the database with your existing products.json:

```typescript
// Run this once to migrate existing data
import { supabase } from './src/lib/supabase'
import productsJson from './src/data/products.json'

async function seedDatabase() {
  const medicubeProducts = productsJson.filter(p => p.brand === 'Medicube')

  for (const product of medicubeProducts) {
    await supabase.from('medicube_products').insert({
      product_id: product.id,
      brand: 'Medicube',
      name: product.name,
      line_collection: null, // Infer from name
      category: product.category.toLowerCase(),
      variants: [{
        sku: product.id,
        option_name: 'Default',
        size_weight: null,
        price: product.price,
        sale_price: null,
        currency: 'USD',
        in_stock: true,
      }],
      description: null,
      key_claims: product.keyIngredients,
      directions: null,
      ingredients_inci: null,
      concern_tags: [],
      images: [product.image],
      country_site_source: 'US',
      barcode_ids: [],
      product_url: product.link,
      raw_html_checksum: '',
    })
  }
}
```

### 4.2 Run First Crawl
Manually trigger the crawler:
```bash
curl -X POST \
  https://your-project.supabase.co/functions/v1/medicube-crawler \
  -H "Authorization: Bearer YOUR_SERVICE_ROLE_KEY"
```

---

## Step 5: Update Mobile App to Use Supabase

### 5.1 Update Product Search Screen
Replace the static product search with Supabase queries:

```typescript
// In ProductSearchScreen.tsx
import { searchProducts } from '../lib/supabase'

const performSearch = async (query: string) => {
  setIsLoading(true)
  try {
    const results = await searchProducts(query, {
      limit: 50,
      inStockOnly: false,
    })
    setSearchResults(results)
  } catch (error) {
    console.error('Search error:', error)
  } finally {
    setIsLoading(false)
  }
}
```

### 5.2 Update Barcode Scanner
```typescript
// In ProductSearchScreen.tsx
import { resolveBarcode } from '../lib/supabase'

const handleBarcodeScan = async (result: any) => {
  const product = await resolveBarcode(result.data)
  if (product) {
    setSelectedProduct(product)
    setShowDetailsModal(true)
  } else {
    Alert.alert('Product Not Found', 'No product found for this barcode.')
  }
}
```

---

## Step 6: Admin Dashboard (Optional)

### 6.1 Create Admin Views in Supabase
Use the SQL Editor to query:

```sql
-- Products missing ingredients
SELECT * FROM products_missing_data;

-- Recent crawl logs
SELECT * FROM crawl_logs ORDER BY started_at DESC LIMIT 10;

-- Products with price changes
SELECT * FROM product_changes WHERE field_name = 'variants' ORDER BY changed_at DESC;

-- Zero-result searches (for improvement)
SELECT query, COUNT(*) as count
FROM zero_result_queries
GROUP BY query
ORDER BY count DESC
LIMIT 20;
```

---

## Monitoring and Maintenance

### Daily Tasks
- Check crawl logs for errors
- Review zero-result queries
- Monitor product count growth

### Weekly Tasks
- Review duplicate products
- Verify barcode accuracy
- Update missing ingredients

### Monthly Tasks
- Analyze crawler performance
- Update product categories
- Review GS1 barcode database

---

## Troubleshooting

### Crawler Failing
- Check robots.txt compliance
- Verify selectors still match site structure
- Reduce rate limiting if getting blocked

### Barcode Lookup Not Working
- Verify barcode format (EAN/UPC/GTIN)
- Check barcode_ids JSONB structure
- Ensure GIN index is created

### Performance Issues
- Add database indexes for slow queries
- Implement Redis caching layer
- Use Supabase connection pooling

---

## Next Steps

1. Set up monitoring alerts (email/Slack)
2. Implement GS1 barcode verification API
3. Add product image CDN
4. Create admin panel for manual corrections
5. Implement A/B testing for search relevance

---

## Cost Estimation

**Supabase Free Tier:**
- 500MB database
- 2GB bandwidth
- 50,000 monthly active users
- Edge Functions: 500,000 invocations/month

**Expected Usage:**
- Database: ~100MB for 500 products
- Bandwidth: ~10GB/month (image-heavy)
- Crawls: ~30 function invocations/month
- **Should stay within free tier for MVP**

**Paid Tier ($25/month):**
- Needed when you exceed free limits
- 8GB database
- 100GB bandwidth
- Automatic backups

---

## Support

For issues:
1. Check Supabase logs
2. Review crawler error logs
3. Test selectors on live site
4. Consult Supabase docs: https://supabase.com/docs
