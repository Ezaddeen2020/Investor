import type { CatalogProduct, DataSource } from "@/types";

export const catalog: CatalogProduct[] = [
  { id: "c1", name: "ماكينة إسبريسو 2 مجموعة", category: "ماكينات", supplier: "مورد أ", price: 18500, previousPrice: 19000, source: "تلقائي", visible: true },
  { id: "c2", name: "مطحنة قهوة تجارية", category: "ماكينات", supplier: "مورد ب", price: 3200, source: "تلقائي", visible: true },
  { id: "c3", name: "ثلاجة عرض زجاجية 120 سم", category: "تبريد", supplier: "مورد أ", price: 6800, source: "يدوي", visible: true },
  { id: "c4", name: "ماكينة ثلج 40 كجم", category: "تبريد", supplier: "مورد ج", price: 5400, previousPrice: 5900, source: "تلقائي", visible: true },
  { id: "c5", name: "طاولة خشب 4 مقاعد", category: "أثاث", supplier: "مورد د", price: 650, source: "يدوي", visible: true },
  { id: "c6", name: "كرسي مقهى منجّد", category: "أثاث", supplier: "مورد د", price: 220, source: "تلقائي", visible: true },
  { id: "c7", name: "نظام كاشير متكامل", category: "أنظمة", supplier: "مورد هـ", price: 2900, source: "تلقائي", visible: false },
  { id: "c8", name: "كاونتر خدمة 2.4 م", category: "أثاث", supplier: "مورد د", price: 7500, source: "يدوي", visible: true },
];

export const dataSources: DataSource[] = [
  { id: "equipment", name: "موردو المعدات", description: "أسعار الماكينات والتبريد من مواقع الموردين", active: true, frequency: "كل 6 ساعات", lastSync: "اليوم 08:30", updated: 64, total: 64 },
  { id: "fees", name: "رسوم الجهات الحكومية", description: "رسوم السجل والبلدية والدفاع المدني", active: true, frequency: "يومياً", lastSync: "اليوم 08:30", updated: 6, total: 6 },
  { id: "rents", name: "إيجارات تبوك", description: "متوسط الإيجار لكل حي من المواقع العقارية", active: false, frequency: "كل 12 ساعة", lastSync: "قبل 3 أيام", updated: 0, total: 12 },
];

export const syncLog = [
  { time: "08:30 ص", source: "أسعار المعدات · مورد أ", result: "64 سجلاً", status: "نجحت" },
  { time: "08:30 ص", source: "رسوم أمانة تبوك", result: "6 سجلات", status: "نجحت" },
  { time: "06:00 ص", source: "إيجارات تبوك (موقع عقاري)", result: "0 سجل", status: "فشلت" },
  { time: "02:00 ص", source: "أسعار الأثاث · مورد د", result: "38 سجلاً", status: "جزئية" },
];

export const recentProjects = [
  { name: "مقهى · تبوك · الراجحي", investor: "عبدالله ع.", cost: 212680, done: true },
  { name: "مقهى · تبوك · العليا", investor: "سارة م.", cost: 268300, done: false },
  { name: "مطعم وجبات سريعة · تبوك", investor: "فهد ق.", cost: 412900, done: false },
  { name: "قهوة مختصة · تبوك · الراجحي", investor: "نورة ح.", cost: 176400, done: true },
];
