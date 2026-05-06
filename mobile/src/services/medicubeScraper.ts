/**
 * Medicube Product Scraper
 *
 * Crawls official Medicube storefronts to build and maintain product catalog
 * Sources: medicube.us, medicube.my, themedicube.com.sg
 *
 * This is designed to run as a serverless function (Supabase Edge Function or similar)
 */

import axios from 'axios';
import * as cheerio from 'cheerio';
import crypto from 'crypto';

// Types
interface ScrapedProduct {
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
  product_url: string;
  raw_html_checksum: string;
}

interface ProductVariant {
  sku: string;
  option_name: string;
  size_weight: string | null;
  price: number;
  sale_price: number | null;
  currency: string;
  in_stock: boolean;
}

interface BarcodeId {
  type: 'EAN' | 'UPC' | 'GTIN';
  value: string;
}

interface CrawlConfig {
  baseUrl: string;
  collectionPath: string;
  countryCode: 'US' | 'MY' | 'SG';
  currency: string;
}

// Site configurations
const SITE_CONFIGS: CrawlConfig[] = [
  {
    baseUrl: 'https://medicube.us',
    collectionPath: '/collections/all',
    countryCode: 'US',
    currency: 'USD',
  },
  {
    baseUrl: 'https://medicube.my',
    collectionPath: '/collections/all',
    countryCode: 'MY',
    currency: 'MYR',
  },
  {
    baseUrl: 'https://themedicube.com.sg',
    collectionPath: '/collections/all',
    countryCode: 'SG',
    currency: 'SGD',
  },
];

// Rate limiting
const RATE_LIMIT_MS = 2000; // 2 seconds between requests
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate stable product ID
function generateProductId(sourceUrl: string, slug: string): string {
  const input = `${sourceUrl}:${slug}`.toLowerCase();
  return crypto.createHash('sha256').update(input).digest('hex').substring(0, 16);
}

// Generate HTML checksum for change detection
function generateChecksum(html: string): string {
  return crypto.createHash('sha256').update(html).digest('hex');
}

// Extract product URLs from collection page
async function getProductUrls(config: CrawlConfig): Promise<string[]> {
  const urls: string[] = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    try {
      const collectionUrl = `${config.baseUrl}${config.collectionPath}?page=${page}`;
      console.log(`Fetching collection page ${page}: ${collectionUrl}`);

      const response = await axios.get(collectionUrl, {
        headers: {
          'User-Agent': 'MedicubeBot/1.0 (Skincare Product Catalog)',
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);

      // Shopify product links (adjust selectors as needed)
      const productLinks = $('a[href*="/products/"]')
        .map((_: any, el: any) => $(el).attr('href'))
        .get()
        .filter((href: any): href is string => !!href && !href.includes('/collections/'))
        .map((href: string) => href.startsWith('http') ? href : `${config.baseUrl}${href}`);

      if (productLinks.length === 0) {
        hasMore = false;
      } else {
        urls.push(...productLinks);
        page++;
        await sleep(RATE_LIMIT_MS);
      }

      // Safety limit
      if (page > 50) {
        console.warn('Hit pagination limit of 50 pages');
        break;
      }

    } catch (error) {
      console.error(`Error fetching collection page ${page}:`, error);
      hasMore = false;
    }
  }

  // Deduplicate
  return Array.from(new Set(urls));
}

// Scrape individual product page
async function scrapeProduct(url: string, config: CrawlConfig): Promise<ScrapedProduct | null> {
  try {
    console.log(`Scraping product: ${url}`);

    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'MedicubeBot/1.0 (Skincare Product Catalog)',
      },
      timeout: 10000,
    });

    const $ = cheerio.load(response.data);
    const html = response.data;

    // Extract Shopify product JSON (most reliable data source)
    const productJsonScript = $('script[type="application/json"][data-product-json]').html() ||
                              $('script:contains("product")').filter((_: any, el: any) => {
                                const text = $(el).html() || '';
                                return text.includes('"product"') && text.includes('"variants"');
                              }).first().html();

    let shopifyProduct: any = null;
    if (productJsonScript) {
      try {
        shopifyProduct = JSON.parse(productJsonScript);
      } catch (e) {
        console.warn('Failed to parse Shopify JSON');
      }
    }

    // Extract basic info
    const productName = shopifyProduct?.title ||
                       $('h1.product-title, h1[itemprop="name"], .product__title').first().text().trim() ||
                       $('meta[property="og:title"]').attr('content') || '';

    if (!productName) {
      console.warn(`Could not extract product name from ${url}`);
      return null;
    }

    // Extract product line/collection
    const lineCollection = inferProductLine(productName);

    // Extract category
    const category = inferCategory(productName, $('meta[property="og:type"]').attr('content'));

    // Extract variants
    const variants: ProductVariant[] = [];
    if (shopifyProduct?.variants) {
      for (const variant of shopifyProduct.variants) {
        variants.push({
          sku: variant.sku || variant.id?.toString() || '',
          option_name: variant.title || 'Default',
          size_weight: variant.option1 || null,
          price: variant.price ? parseFloat(variant.price) / 100 : 0,
          sale_price: variant.compare_at_price ? parseFloat(variant.compare_at_price) / 100 : null,
          currency: config.currency,
          in_stock: variant.available || false,
        });
      }
    } else {
      // Fallback: scrape from HTML
      const priceText = $('.product-price, .price, [itemprop="price"]').first().text().trim();
      const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;

      variants.push({
        sku: generateProductId(url, productName),
        option_name: 'Default',
        size_weight: null,
        price,
        sale_price: null,
        currency: config.currency,
        in_stock: !$('.sold-out, .out-of-stock').length,
      });
    }

    // Extract description
    const description = shopifyProduct?.description ||
                       $('.product-description, [itemprop="description"], .product__description')
                         .first().text().trim() || null;

    // Extract key claims/benefits
    const key_claims: string[] = [];
    $('.benefits li, .product-benefits li, .key-benefits li').each((_: any, el: any) => {
      const claim = $(el).text().trim();
      if (claim) key_claims.push(claim);
    });

    // Extract directions
    const directions = $('.directions, .how-to-use, .usage').first().text().trim() || null;

    // Extract ingredients
    const ingredients_inci = $('.ingredients, [data-ingredients], .ingredient-list')
      .first().text().trim().replace(/ingredients?:?\s*/gi, '') || null;

    // Extract concern tags
    const concern_tags = inferConcernTags(productName, description, ingredients_inci);

    // Extract images
    const images: string[] = [];
    if (shopifyProduct?.images) {
      images.push(...shopifyProduct.images.map((img: string) =>
        img.startsWith('http') ? img : `https:${img}`
      ));
    } else {
      $('.product-images img, [data-product-image]').each((_: any, el: any) => {
        const src = $(el).attr('src') || $(el).attr('data-src');
        if (src && !src.includes('blank.svg')) {
          images.push(src.startsWith('http') ? src : `${config.baseUrl}${src}`);
        }
      });
    }

    // Extract barcodes (if present in structured data or meta tags)
    const barcode_ids: BarcodeId[] = [];
    const gtinMeta = $('meta[property="product:gtin13"], meta[itemprop="gtin13"]').attr('content');
    if (gtinMeta) {
      barcode_ids.push({ type: 'GTIN', value: gtinMeta });
    }

    // Generate product ID
    const slug = url.split('/products/')[1]?.split('?')[0] || productName.toLowerCase().replace(/\s+/g, '-');
    const product_id = generateProductId(config.baseUrl, slug);

    return {
      product_id,
      brand: 'Medicube',
      name: productName,
      line_collection: lineCollection,
      category,
      variants,
      description,
      key_claims,
      directions,
      ingredients_inci,
      concern_tags,
      images,
      country_site_source: config.countryCode,
      barcode_ids,
      product_url: url,
      raw_html_checksum: generateChecksum(html),
    };

  } catch (error) {
    console.error(`Error scraping ${url}:`, error);
    return null;
  }
}

// Infer product line from name
function inferProductLine(name: string): string | null {
  const nameLower = name.toLowerCase();

  if (nameLower.includes('zero pore')) return 'Zero Pore';
  if (nameLower.includes('red') && nameLower.includes('lacto')) return 'Red Lacto Collagen';
  if (nameLower.includes('pdrn')) return 'PDRN';
  if (nameLower.includes('age-r') || nameLower.includes('ager')) return 'AGE-R';
  if (nameLower.includes('triple collagen')) return 'Triple Collagen';
  if (nameLower.includes('deep vita')) return 'Deep Vita C';
  if (nameLower.includes('glass glow')) return 'Glass Glow';
  if (nameLower.includes('golden boba')) return 'Golden Boba';

  return null;
}

// Infer category from name
function inferCategory(name: string, metaType?: string): string {
  const nameLower = name.toLowerCase();

  if (nameLower.includes('cleanser') || nameLower.includes('cleansing')) return 'cleanser';
  if (nameLower.includes('toner') || nameLower.includes('pad')) return 'toner';
  if (nameLower.includes('serum')) return 'serum';
  if (nameLower.includes('cream') || nameLower.includes('moisturizer')) return 'moisturizer';
  if (nameLower.includes('mask')) return 'mask';
  if (nameLower.includes('sunscreen') || nameLower.includes('spf')) return 'sunscreen';
  if (nameLower.includes('essence')) return 'essence';
  if (nameLower.includes('booster') || nameLower.includes('device') || nameLower.includes('age-r')) return 'device';
  if (nameLower.includes('gel')) return 'gel';

  return 'treatment';
}

// Infer concern tags from content
function inferConcernTags(name: string, description: string | null, ingredients: string | null): string[] {
  const tags: Set<string> = new Set();
  const content = `${name} ${description || ''} ${ingredients || ''}`.toLowerCase();

  if (content.includes('pore') || content.includes('blackhead')) tags.add('pores');
  if (content.includes('acne') || content.includes('blemish')) tags.add('acne');
  if (content.includes('aging') || content.includes('wrinkle') || content.includes('collagen')) tags.add('anti-aging');
  if (content.includes('brighten') || content.includes('dark spot') || content.includes('vitamin c')) tags.add('brightening');
  if (content.includes('hydrat') || content.includes('moisture')) tags.add('hydration');
  if (content.includes('soothing') || content.includes('centella') || content.includes('cica')) tags.add('soothing');
  if (content.includes('sensitive')) tags.add('sensitive-skin');
  if (content.includes('oil control') || content.includes('sebum')) tags.add('oil-control');
  if (content.includes('firm') || content.includes('lift')) tags.add('firming');
  if (content.includes('exfoliat') || content.includes('aha') || content.includes('bha')) tags.add('exfoliation');

  return Array.from(tags);
}

// Main crawl function
export async function crawlMedicubeSite(config: CrawlConfig): Promise<ScrapedProduct[]> {
  console.log(`Starting crawl of ${config.baseUrl}`);

  const products: ScrapedProduct[] = [];

  // Get all product URLs
  const productUrls = await getProductUrls(config);
  console.log(`Found ${productUrls.length} product URLs`);

  // Scrape each product
  for (const url of productUrls) {
    const product = await scrapeProduct(url, config);
    if (product) {
      products.push(product);
    }
    await sleep(RATE_LIMIT_MS);
  }

  console.log(`Completed crawl: ${products.length} products scraped`);
  return products;
}

// Crawl all sites
export async function crawlAllSites(): Promise<ScrapedProduct[]> {
  const allProducts: ScrapedProduct[] = [];

  for (const config of SITE_CONFIGS) {
    try {
      const products = await crawlMedicubeSite(config);
      allProducts.push(...products);
    } catch (error) {
      console.error(`Error crawling ${config.baseUrl}:`, error);
    }
  }

  return allProducts;
}

// Deduplicate products across sites
export function deduplicateProducts(products: ScrapedProduct[]): ScrapedProduct[] {
  const productMap = new Map<string, ScrapedProduct>();

  for (const product of products) {
    // Create deduplication key based on normalized name + size
    const normalizedName = product.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const firstVariantSize = product.variants[0]?.size_weight || '';
    const dedupKey = `${normalizedName}:${firstVariantSize}`;

    const existing = productMap.get(dedupKey);

    if (!existing) {
      productMap.set(dedupKey, product);
    } else {
      // Prefer US site data, merge missing fields
      const merged = { ...existing };

      if (product.country_site_source === 'US') {
        Object.assign(merged, product);
      } else {
        // Fill in missing fields from other regions
        if (!merged.ingredients_inci && product.ingredients_inci) {
          merged.ingredients_inci = product.ingredients_inci;
        }
        if (!merged.description && product.description) {
          merged.description = product.description;
        }
        if (merged.barcode_ids.length === 0 && product.barcode_ids.length > 0) {
          merged.barcode_ids = product.barcode_ids;
        }
      }

      productMap.set(dedupKey, merged);
    }
  }

  return Array.from(productMap.values());
}
