/**
 * نماذج البيانات. هي الأساس المقترح لتصميم قاعدة البيانات:
 * كل واجهة هنا تقابل جدولاً (أو عدة جداول) لاحقاً.
 */
export type District = "الراجحي" | "العليا";
export type Confidence = "confirmed" | "estimated";

/** منتج اختاره المستثمر لمتطلب معيّن، بسعره وقت الاختيار */
export interface SelectedItem {
  id: string;
  name: string;
  store: string;
  price: number;
  link?: string;
  fetchedAt: string;
  demo: boolean;
}

export interface Property {
  id: string;
  district: District;
  street: string;
  area: number;
  annualRent: number;
  pricePerMeter: number;
  frontage: number;
  /** موضع الدبوس على الخريطة التوضيحية (نسبة مئوية) */
  pin: { x: number; y: number };
}

export interface LeaseTerms {
  installments: 1 | 2 | 4 | 12;
  depositRate: 0 | 0.05 | 0.1;
  broker: boolean;
  registration: boolean;
  utilitiesDeposit: boolean;
}

export interface BusinessSetup {
  entity: "individual" | "company";
  workers: number;
  signArea: number;
  chamber: boolean;
  outdoorSeating: boolean;
  delivery: boolean;
}

/** منتج وعدده */
export interface CartLine {
  item: SelectedItem;
  quantity: number;
}

/** المفتاح هو معرّف المتطلب، وقد يحتوي أكثر من منتج */
export type EquipmentCart = Record<string, CartLine[]>;
export type Quantities = Record<string, number>;

export interface GovFee {
  id: string;
  name: string;
  authority: string;
  method: string;
  amount: number;
  duration: string;
  confidence: Confidence;
}

export type CostCategory = "government" | "rent" | "property" | "equipment" | "fitout" | "preopening";

export interface CostItem {
  id: string;
  category: CostCategory;
  name: string;
  detail: string;
  amount: number;
  confidence: Confidence;
}

export interface Competitor {
  name: string;
  distance: number;
  rating: number;
  lattePrice: number;
  weakness: string;
}

export interface CatalogProduct {
  id: string;
  name: string;
  category: "ماكينات" | "تبريد" | "أثاث" | "أنظمة";
  supplier: string;
  price: number;
  previousPrice?: number;
  source: "تلقائي" | "يدوي";
  visible: boolean;
}

export interface DataSource {
  id: string;
  name: string;
  description: string;
  active: boolean;
  frequency: string;
  lastSync: string;
  updated: number;
  total: number;
}
