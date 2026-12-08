/**
 * التخزين الدائم للأسعار وعدّاد البحث، في ملف محلي.
 * يناسب جهازك أو خادماً واحداً، ولا يناسب الاستضافة بلا قرص دائم مثل Vercel.
 * للتبديل لاحقاً: اكتب تنفيذاً آخر لواجهة PriceStore وأسنده إلى priceStore.
 */
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { pricesConfig } from "./config";
import type { SavedPrices } from "./types";

export interface PriceStore {
  get(key: string): Promise<SavedPrices | undefined>;
  set(key: string, value: SavedPrices): Promise<void>;
  /** يحجز عملية بحث من رصيد الشهر، ويعيد false إذا بلغنا الحد */
  reserveSearch(provider: string, month: string, limit: number): Promise<boolean>;
}

type FileData = {
  prices: Record<string, SavedPrices>;
  usage: Record<string, number>;
};

const filePath = () => path.resolve(/* turbopackIgnore: true */ process.cwd(), pricesConfig().dataFile);

async function load(): Promise<FileData> {
  try {
    return JSON.parse(await readFile(filePath(), "utf8"));
  } catch (error) {
    // ملف غير موجود = بداية جديدة. أي خطأ آخر نوقف عنده حتى لا يُصفَّر العدّاد.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { prices: {}, usage: {} };
    throw error;
  }
}

async function save(data: FileData) {
  const file = filePath();
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(`${file}.tmp`, JSON.stringify(data, null, 2), "utf8");
  await rename(`${file}.tmp`, file);
}

// عمليات الكتابة تنتظر بعضها حتى لا تضيع إحداها
let queue: Promise<unknown> = Promise.resolve();
function locked<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task);
  queue = result.catch(() => undefined);
  return result;
}

const fileStore: PriceStore = {
  get: (key) => locked(async () => (await load()).prices[key]),

  set: (key, value) =>
    locked(async () => {
      const data = await load();
      data.prices[key] = value;
      await save(data);
    }),

  reserveSearch: (provider, month, limit) =>
    locked(async () => {
      const data = await load();
      const key = `${provider}:${month}`;
      const used = data.usage[key] ?? 0;
      if (used >= limit) return false;
      data.usage[key] = used + 1;
      await save(data);
      return true;
    }),
};

export const priceStore: PriceStore = fileStore;
