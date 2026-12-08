/** مزود تجريبي: بيانات محلية، دون أي اتصال خارجي أو مفتاح. الأسعار غير حقيقية. */
import { findRequirement } from "@/data/projects";
import type { PriceItem, PriceProvider } from "./types";

const samples = [
  { store: "نون", factor: 0.82, label: "اقتصادي" },
  { store: "Amazon.sa", factor: 1, label: "عملي", discount: 1.25 },
  { store: "eXtra Stores", factor: 1.18, label: "احترافي بمواصفات عالية للمقاهي والمطاعم مع ضمان سنتين وملحقات إضافية كاملة" },
  { store: "Jarir", factor: 1.06, label: "قياسي" },
  { store: "Temu", factor: 0.64, label: "صغير", discount: 1.6, brokenImage: true },
  { store: "AliExpress", factor: 0.9, label: "مستورد" },
];

const round = (value: number) => Math.round(value * 100) / 100;

export function mockItems(productId: string): PriceItem[] {
  const product = findRequirement(productId);
  if (!product) return [];
  return samples.map((sample, index) => {
    const price = round(product.estimate * sample.factor);
    return {
      id: `mock-${productId}-${index + 1}`,
      title: `${product.name} - ${sample.label}`,
      price,
      oldPrice: sample.discount ? round(price * sample.discount) : undefined,
      store: sample.store,
      link: `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(product.searchQuery)}`,
      // رابط مكسور عمداً لتجربة ظهور الصورة البديلة
      imageUrl: sample.brokenImage ? "/missing-demo-image.png" : undefined,
    };
  });
}

export const mockProvider: PriceProvider = {
  name: "mock",
  async search(_searchQuery, productId) {
    await new Promise((resolve) => setTimeout(resolve, 600)); // لإظهار حالة التحميل
    return mockItems(productId);
  },
};
