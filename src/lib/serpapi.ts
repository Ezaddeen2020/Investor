/**
 * البحث في Google Shopping عبر SerpApi. يعمل في الخادم فقط حتى لا يظهر المفتاح للزوار.
 * https://serpapi.com/google-shopping-api
 */
import type { Product } from "@/types";
import { isAllowedStore } from "./stores";

const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const CACHE_MAX_ENTRIES = 200;
/** حد بسيط يحمي رصيد البحث. لا يغني عن تسجيل الدخول قبل نشر الموقع. */
const MAX_SEARCHES_PER_MINUTE = 15;

export type SearchResult = { products: Product[]; fetchedAt: string };

export class SearchError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

const cache = new Map<string, { expires: number; result: SearchResult }>();
let recentSearches: number[] = [];

type ShoppingResult = {
  product_id?: string;
  title?: string;
  source?: string;
  extracted_price?: number;
  extracted_old_price?: number;
  price?: string;
  thumbnail?: string;
  product_link?: string;
};

const httpsOnly = (url?: string) => (url?.startsWith("https://") ? url : undefined);

function toProduct(item: ShoppingResult): Product | null {
  const { title, extracted_price: price } = item;
  if (!title || typeof price !== "number" || price <= 0) return null;
  // نستبعد أي سعر بعملة أخرى حتى لا يدخل الميزانية على أنه ريال
  if (item.price && /[$€£]|USD|AED|EGP/.test(item.price)) return null;
  const store = item.source ?? "";
  if (!isAllowedStore(store)) return null;
  return {
    id: item.product_id ?? `${store}-${title}`,
    name: title,
    store,
    price,
    oldPrice: item.extracted_old_price,
    image: httpsOnly(item.thumbnail),
    link: httpsOnly(item.product_link),
  };
}

export async function searchShopping(query: string, apiKey: string): Promise<SearchResult> {
  const key = query.toLowerCase();
  const now = Date.now();
  const cached = cache.get(key);
  if (cached && cached.expires > now) return cached.result;

  recentSearches = recentSearches.filter((time) => now - time < 60_000);
  if (recentSearches.length >= MAX_SEARCHES_PER_MINUTE) {
    throw new SearchError("عمليات بحث كثيرة، حاول بعد دقيقة.", 429);
  }
  recentSearches.push(now);

  const params = new URLSearchParams({
    engine: "google_shopping",
    q: query,
    gl: "sa",
    hl: "ar",
    google_domain: "google.com.sa",
    location: "Saudi Arabia",
    api_key: apiKey,
  });

  let response: Response;
  let body: { error?: string; shopping_results?: ShoppingResult[] };
  try {
    response = await fetch(`https://serpapi.com/search.json?${params}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    body = await response.json();
  } catch {
    throw new SearchError("تعذّر الاتصال بخدمة البحث.", 502);
  }

  if (!response.ok) {
    // لا نسجّل الرابط لأنه يحتوي المفتاح
    console.error("SerpApi error", response.status, body.error);
    if (response.status === 401) throw new SearchError("مفتاح خدمة البحث غير صحيح.", 502);
    if (response.status === 429) throw new SearchError("انتهى رصيد خدمة البحث أو تجاوزت الحد.", 429);
    throw new SearchError("خدمة البحث أرجعت خطأ.", 502);
  }

  // الخدمة ترجع 200 مع حقل error أيضاً عندما لا توجد نتائج
  const products = (body.shopping_results ?? [])
    .map(toProduct)
    .filter((product): product is Product => product !== null);
  const unique = [...new Map(products.map((p) => [p.id, p])).values()].slice(0, 24);
  const result = { products: unique, fetchedAt: new Date(now).toISOString() };

  if (unique.length) {
    if (cache.size >= CACHE_MAX_ENTRIES) cache.delete(cache.keys().next().value!);
    cache.set(key, { expires: now + CACHE_TTL_MS, result });
  }
  return result;
}
