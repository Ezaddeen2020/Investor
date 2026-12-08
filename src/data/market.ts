import type { Competitor } from "@/types";

export const competitors: Competitor[] = [
  { name: "منافس 1 · قهوة مختصة", distance: 250, rating: 4.6, lattePrice: 16, weakness: "بدون جلسات عائلية" },
  { name: "منافس 2 · Café", distance: 380, rating: 4.2, lattePrice: 13, weakness: "ازدحام وقت الذروة" },
  { name: "منافس 3 · Café", distance: 520, rating: 4.4, lattePrice: 14, weakness: "يغلق مبكراً 11 م" },
  { name: "منافس 4 · قهوة مختصة", distance: 640, rating: 4.7, lattePrice: 18, weakness: "سعر مرتفع" },
  { name: "منافس 5 · كشك", distance: 710, rating: 4.0, lattePrice: 11, weakness: "بدون مقاعد" },
  { name: "منافس 6 · Café", distance: 890, rating: 4.3, lattePrice: 14, weakness: "قائمة محدودة" },
];

export const fitFactors = [
  { label: "حجم الطلب", value: 90 },
  { label: "المنافسة", value: 78 },
  { label: "سهولة الوصول", value: 88 },
  { label: "الإيجار مقابل الدخل", value: 92 },
  { label: "المواقف", value: 70 },
];

export const hourlyTraffic = [
  { hour: "6ص", value: 45 }, { hour: "8ص", value: 80 }, { hour: "10ص", value: 100 },
  { hour: "12م", value: 85 }, { hour: "2م", value: 65 }, { hour: "4م", value: 40 },
  { hour: "6م", value: 50 }, { hour: "8م", value: 55 }, { hour: "10م", value: 45 },
  { hour: "12ص", value: 20 },
];
