/** منطق ترشيد الرصيد. يعمل في الخادم فقط، ومشترك بين كل المزودين. */
import { isAllowedStore } from "@/lib/stores";
import { pricesConfig } from "./config";
import { mockProvider } from "./mock";
import { priceStore } from "./store";
import type { PriceProvider, PricesResponse, SavedPrices } from "./types";

const MAX_ITEMS = 12;
const DAY_MS = 24 * 60 * 60 * 1000;

/** يضاف serper هنا بعد موافقة صاحب المشروع */
const providers: Record<string, PriceProvider> = { mock: mockProvider };

/** حالات للتجربة في وضع mock فقط: ?mock=empty أو error أو limit */
export type Scenario = "empty" | "error" | "limit";

export class PricesError extends Error {}

// الضغطات المتزامنة على المنتج نفسه تنتظر بحثاً واحداً
const inFlight = new Map<string, Promise<PricesResponse>>();

export function googleShoppingUrl(searchQuery: string) {
  return `https://www.google.com/search?${new URLSearchParams({ tbm: "shop", gl: "sa", hl: "ar", q: searchQuery })}`;
}

export async function getPrices(
  product: { id: string; searchQuery: string },
  scenario?: Scenario,
): Promise<PricesResponse> {
  const config = pricesConfig();
  const provider = providers[config.provider];
  if (!provider) {
    throw new PricesError(`المزود "${config.provider}" غير مفعّل بعد. اضبط PRICES_PROVIDER=mock.`);
  }

  const demo = provider.name === "mock";
  const base = { demo, limitReached: false, googleUrl: googleShoppingUrl(product.searchQuery) };
  const test = demo ? scenario : undefined;
  if (test === "error") throw new PricesError("خطأ تجريبي: تعذّر جلب الأسعار.");
  if (test === "empty") return { ...base, items: [], fetchedAt: new Date().toISOString() };

  const key = `${provider.name}:${product.id}`;
  const answer = (saved: SavedPrices | undefined, limitReached: boolean): PricesResponse => ({
    ...base,
    limitReached,
    items: saved?.items ?? [],
    fetchedAt: saved?.fetchedAt ?? null,
  });

  if (test === "limit") return answer(await priceStore.get(key), true);

  const running = inFlight.get(key);
  if (running) return running;

  const task = (async () => {
    const saved = await priceStore.get(key);
    const age = saved ? Date.now() - Date.parse(saved.fetchedAt) : Infinity;
    if (saved && age < config.cacheDays * DAY_MS) return answer(saved, false);

    const month = new Date().toISOString().slice(0, 7);
    if (!(await priceStore.reserveSearch(provider.name, month, config.monthlyLimit))) {
      return answer(saved, true);
    }

    // الخطأ يخرج من هنا دون حفظ ودون إعادة محاولة
    const found = await provider.search(product.searchQuery, product.id);
    const fresh: SavedPrices = {
      items: found.filter((item) => isAllowedStore(item.store)).slice(0, MAX_ITEMS),
      fetchedAt: new Date().toISOString(),
    };
    await priceStore.set(key, fresh);
    return answer(fresh, false);
  })();

  inFlight.set(key, task);
  try {
    return await task;
  } finally {
    inFlight.delete(key);
  }
}
