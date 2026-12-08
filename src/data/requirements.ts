/**
 * أقسام ومتطلبات الخطوة 2.
 * متطلبات "الأجهزة والمعدات" وأسعارها من التصميم. تفاصيل الأقسام الأخرى افتراضية
 * ومجموع كل قسم يطابق التصميم (8,000 و 5,670 و 7,761).
 * الأسعار هنا تجريبية وتُستبدل بنتائج SerpApi عند اختيار المستثمر.
 */
import type { Product } from "@/types";
import { products as machines } from "./products";

export type Requirement = {
  id: string;
  name: string;
  quantity: number;
  /** نص البحث المرسل إلى SerpApi */
  query: string;
  /** منتجات تجريبية تظهر عندما لا يوجد مفتاح */
  demo: Product[];
  /** المنتج المختار مبدئياً من القائمة التجريبية */
  defaultId: string;
  /** منتج مبدئي خارج القائمة، يحافظ على مجموع التصميم */
  seed?: Product;
};

/** ثلاثة بدائل تجريبية، الأوسط هو المختار مبدئياً بسعر التصميم */
function requirement(id: string, name: string, quantity: number, price: number, query = name): Requirement {
  const demo = [0.8, 1, 1.35].map((factor, index) => ({
    id: `demo-${id}-${index + 1}`,
    name: `${name} · نموذج ${index + 1}`,
    store: "متجر تجريبي",
    price: Math.round(price * factor),
  }));
  return { id, name, quantity, query, demo, defaultId: demo[1].id };
}

const espresso: Requirement = {
  id: "espresso",
  name: "ماكينة إسبريسو",
  quantity: 1,
  query: "ماكينة قهوة إسبريسو",
  demo: machines.map((p, index) => ({ ...p, image: `/demo/espresso-${index + 1}.jpg` })),
  defaultId: "p5",
};

/** من صورة نتائج البحث المرفقة، للعرض فقط */
const grinder: Requirement = {
  ...requirement("grinder", "مطحنة قهوة", 1, 1850, "مطحنة قهوة كهربائية"),
  demo: [
    { id: "g-1", name: "مطحنة قهوة كهربائية كليتون", store: "Temu", price: 66.93, sale: true, image: "/demo/grinder-1.jpg" },
    { id: "g-2", name: "مطحنة حبوب القهوة الاحترافية", store: "AliExpress", price: 188.89, image: "/demo/grinder-2.jpg" },
    { id: "g-3", name: "MIBRU Electric مطحنة قهوة", store: "Amazon.sa", price: 69, image: "/demo/grinder-3.jpg" },
    { id: "g-4", name: "Brutelle طاحونة مكينه اسبريسو", store: "Temu", price: 175.98, sale: true, image: "/demo/grinder-4.jpg" },
  ],
  seed: { id: "g-seed", name: "مطحنة قهوة", store: "سعر تقديري", price: 1850 },
};

export const sections = [
  {
    id: "devices",
    name: "الأجهزة والمعدات",
    requirements: [
      espresso,
      grinder,
      requirement("fridge", "ثلاجة عرض مشروبات", 1, 4200),
      requirement("ice", "صانعة ثلج", 1, 2900),
      requirement("blender", "خلاط احترافي", 2, 650),
    ],
  },
  {
    id: "furniture",
    name: "الأثاث",
    requirements: [
      requirement("tables", "طاولات", 6, 450, "طاولة مقهى"),
      requirement("chairs", "كراسي", 24, 150, "كرسي مقهى"),
      requirement("counter", "كاونتر خدمة", 1, 1200),
      requirement("shelves", "رفوف عرض", 1, 500),
    ],
  },
  {
    id: "systems",
    name: "الأنظمة التقنية",
    requirements: [
      requirement("pos", "جهاز كاشير", 1, 2900),
      requirement("printer", "طابعة فواتير", 1, 650, "طابعة فواتير حرارية"),
      requirement("payment", "جهاز دفع شبكة", 1, 920),
      requirement("cameras", "كاميرات مراقبة", 4, 300, "كاميرا مراقبة"),
    ],
  },
  {
    id: "safety",
    name: "التجهيزات والسلامة",
    requirements: [
      requirement("water", "فلتر مياه", 1, 2400, "فلتر مياه تجاري"),
      requirement("extinguisher", "طفاية حريق", 3, 187),
      requirement("ac", "مكيف سبليت", 2, 2400),
    ],
  },
];

export const allRequirements = sections.flatMap((section) => section.requirements);
