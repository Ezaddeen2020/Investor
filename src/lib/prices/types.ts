/** النوع الموحد للأسعار. أي مزود جديد (Serper أو SerpApi) يحوّل نتائجه إليه. */
export interface PriceItem {
  id: string;
  title: string;
  /** بالريال السعودي */
  price: number;
  oldPrice?: number;
  store: string;
  link?: string;
  imageUrl?: string;
}

export interface PriceProvider {
  name: string;
  /** يرمي خطأ عند الفشل. لا يعيد المحاولة. */
  search(searchQuery: string, productId: string): Promise<PriceItem[]>;
}

export interface SavedPrices {
  items: PriceItem[];
  fetchedAt: string;
}

/** رد المسار /api/prices/[id] */
export interface PricesResponse {
  items: PriceItem[];
  fetchedAt: string | null;
  demo: boolean;
  /** بلغنا حد البحث الشهري */
  limitReached: boolean;
  googleUrl: string;
  error?: string;
}
