/**
 * المشاريع الاستثمارية في المنصة. لإضافة مشروع جديد أضف عنصراً إلى projects فقط.
 * كل الأرقام تجريبية. عند ربط قاعدة البيانات تُقرأ هذه القوائم منها.
 */
import type { IconName } from "@/components/ui/Icon";
import type { BusinessSetup } from "@/types";

export type Requirement = {
  id: string;
  name: string;
  quantity: number;
  /** نص البحث الذي يرسله الخادم إلى مزود الأسعار */
  searchQuery: string;
  /** سعر تقديري للوحدة، يُحسب قبل أن يختار المستثمر منتجاً */
  estimate: number;
};

export type Section = { id: string; name: string; requirements: Requirement[] };

export type FixedCost = { id: string; name: string; detail: string; amount: number };

export type ProjectTemplate = {
  id: "cafe" | "restaurant" | "salon";
  name: string;
  description: string;
  icon: IconName;
  budget: number;
  /** العقار المقترح مبدئياً من قائمة العقارات */
  propertyId: string;
  setup: BusinessSetup;
  /** عدد المقاعد للمشاريع التي فيها طاولات */
  seats?: number;
  /** مساحة المحل المناسبة للمشروع بالمتر المربع (تقديرية) */
  shopArea: { min: number; max: number };
  sections: Section[];
  fitout: FixedCost[];
  /** يجب أن تبقى المعرفات reserve و materials و marketing */
  preopening: FixedCost[];
  hiring: { role: string; count: number; salary: number }[];
};

const requirement = (id: string, name: string, quantity: number, estimate: number, searchQuery = name): Requirement =>
  ({ id, name, quantity, estimate, searchQuery });

const cost = (id: string, name: string, detail: string, amount: number): FixedCost => ({ id, name, detail, amount });

const preopening = (reserve: number, materials: number, materialsDetail: string, marketing: number) => [
  cost("reserve", "احتياطي تشغيلي (3 أشهر)", "رواتب وإيجار وخدمات", reserve),
  cost("materials", "مواد أولية", materialsDetail, materials),
  cost("marketing", "تسويق الافتتاح", "حملة رقمية وعروض", marketing),
];

const fitout = (design: number, mep: number, carpentry: number, identity: number) => [
  cost("design", "تصميم وديكور داخلي", "تقدير حسب المساحة", design),
  cost("mep", "كهرباء وسباكة وتكييف", "أعمال الموقع", mep),
  cost("carpentry", "نجارة وأعمال خشبية", "تقدير", carpentry),
  cost("identity", "هوية بصرية ولوحات داخلية", "تقدير", identity),
];

const setup = (workers: number, signArea: number): BusinessSetup =>
  ({ entity: "individual", workers, signArea, chamber: true, outdoorSeating: false, delivery: false });

// متطلبات مشتركة بين المشاريع
const pos = requirement("pos", "جهاز كاشير", 1, 2900);
const printer = requirement("printer", "طابعة فواتير", 1, 650, "طابعة فواتير حرارية");
const payment = requirement("payment", "جهاز دفع شبكة", 1, 920);
const cameras = requirement("cameras", "كاميرات مراقبة", 4, 300, "كاميرا مراقبة");
const extinguisher = requirement("extinguisher", "طفاية حريق", 3, 187);
const ac = requirement("ac", "مكيف سبليت", 2, 2400);
const systems: Section = { id: "systems", name: "الأنظمة التقنية", requirements: [pos, printer, payment, cameras] };

export const projects: ProjectTemplate[] = [
  {
    id: "cafe",
    name: "مقهى",
    description: "قهوة مختصة ومشروبات باردة وجلسات داخلية",
    icon: "cup",
    budget: 250_000,
    propertyId: "r80",
    setup: setup(4, 6),
    seats: 24,
    shopArea: { min: 40, max: 90 },
    sections: [
      {
        id: "devices",
        name: "الأجهزة والمعدات",
        requirements: [
          requirement("espresso", "ماكينة إسبريسو", 1, 5999, "ماكينة قهوة إسبريسو"),
          requirement("grinder", "مطحنة قهوة", 1, 1850, "مطحنة قهوة كهربائية"),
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
      systems,
      {
        id: "safety",
        name: "التجهيزات والسلامة",
        requirements: [requirement("water", "فلتر مياه", 1, 2400, "فلتر مياه تجاري"), extinguisher, ac],
      },
    ],
    fitout: fitout(18000, 14000, 9000, 4000),
    preopening: preopening(30000, 12000, "بن ومواد التحضير", 8000),
    hiring: [
      { role: "باريستا", count: 2, salary: 4000 },
      { role: "كاشير", count: 1, salary: 3000 },
      { role: "مساعد وخدمة", count: 1, salary: 3000 },
    ],
  },
  {
    id: "restaurant",
    name: "مطعم",
    description: "مطعم وجبات بمطبخ كامل وصالة طعام",
    icon: "burger",
    budget: 450_000,
    propertyId: "o110",
    setup: setup(8, 8),
    seats: 40,
    shopArea: { min: 80, max: 200 },
    sections: [
      {
        id: "kitchen",
        name: "معدات المطبخ",
        requirements: [
          requirement("stove", "موقد غاز تجاري", 2, 3500),
          requirement("oven", "فرن تجاري", 1, 8500),
          requirement("fryer", "قلاية", 2, 2200, "قلاية تجارية"),
          requirement("grill", "شواية", 1, 3200, "شواية تجارية"),
          requirement("hood", "شفاط مطبخ", 1, 7000, "شفاط مطبخ تجاري"),
          requirement("r-fridge", "ثلاجة تجارية", 2, 5500, "ثلاجة تجارية ستانلس"),
          requirement("freezer", "فريزر", 1, 4800, "فريزر تجاري"),
          requirement("prep", "طاولة تحضير ستانلس", 3, 900),
        ],
      },
      {
        id: "furniture",
        name: "أثاث الصالة",
        requirements: [
          requirement("r-tables", "طاولات طعام", 10, 550, "طاولة مطعم"),
          requirement("r-chairs", "كراسي طعام", 40, 180, "كرسي مطعم"),
          requirement("r-counter", "كاونتر استقبال", 1, 3000, "كاونتر مطعم"),
        ],
      },
      systems,
      { id: "safety", name: "التجهيزات والسلامة", requirements: [extinguisher, ac] },
    ],
    fitout: fitout(35000, 32000, 14000, 7000),
    preopening: preopening(60000, 25000, "مواد غذائية وتغليف", 12000),
    hiring: [
      { role: "طباخ", count: 3, salary: 4500 },
      { role: "مساعد مطبخ", count: 2, salary: 3000 },
      { role: "خدمة وكاشير", count: 3, salary: 3000 },
    ],
  },
  {
    id: "salon",
    name: "صالون حلاقة",
    description: "صالون حلاقة رجالي بكراسي خدمة ومنطقة انتظار",
    icon: "scissors",
    budget: 180_000,
    propertyId: "r70",
    setup: setup(3, 4),
    shopArea: { min: 30, max: 80 },
    sections: [
      {
        id: "devices",
        name: "أدوات الحلاقة",
        requirements: [
          requirement("clippers", "ماكينة حلاقة", 6, 350, "ماكينة حلاقة احترافية"),
          requirement("dryer", "مجفف شعر", 3, 250, "مجفف شعر احترافي"),
          requirement("sterilizer", "جهاز تعقيم أدوات", 2, 450),
          requirement("towel", "معقم ومسخن مناشف", 1, 700, "مسخن مناشف صالون"),
        ],
      },
      {
        id: "furniture",
        name: "أثاث الصالون",
        requirements: [
          requirement("barber-chair", "كرسي حلاقة", 3, 2800),
          requirement("washbasin", "مغسلة شعر", 1, 2200, "مغسلة شعر صالون"),
          requirement("mirror", "مرآة بإضاءة", 3, 600),
          requirement("waiting", "كرسي انتظار", 6, 220),
          requirement("reception", "كاونتر استقبال", 1, 1800),
        ],
      },
      systems,
      { id: "safety", name: "التجهيزات والسلامة", requirements: [extinguisher, ac] },
    ],
    fitout: fitout(14000, 9000, 6000, 3500),
    preopening: preopening(22000, 5000, "مستحضرات ومناشف ومستلزمات", 5000),
    hiring: [
      { role: "حلاق", count: 3, salary: 3500 },
    ],
  },
];

export const requirementsOf = (project: ProjectTemplate) => project.sections.flatMap((s) => s.requirements);

/** يبحث في كل المشاريع، ويستخدمه الخادم للتحقق من معرّف المنتج */
export const findRequirement = (id: string) => projects.flatMap(requirementsOf).find((r) => r.id === id);
