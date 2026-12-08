import type { totalsByCategory } from "@/lib/calc";
import type { CostItem } from "@/types";

type Totals = ReturnType<typeof totalsByCategory>;

/** تجميع التكاليف كما يظهر في صفحة الميزانية والخطة النهائية */
export function budgetRows(totals: Totals, items: CostItem[]) {
  const amount = (id: string) => items.find((i) => i.id === id)?.amount ?? 0;
  return [
    { label: "الإيجار السنوي", amount: totals.rent, color: "var(--navy)", confirmed: true },
    { label: "التجهيز والديكور وأعمال الموقع", amount: totals.fitout, color: "var(--blue)", confirmed: false },
    { label: "المعدات والأثاث والأنظمة", amount: totals.equipment, color: "#0a7aae", confirmed: true },
    { label: "احتياطي ما قبل الافتتاح", amount: amount("reserve"), color: "var(--gold)", confirmed: false },
    { label: "المواد الخام الأولية", amount: amount("materials"), color: "#3f6f84", confirmed: false },
    { label: "التسويق الافتتاحي", amount: amount("marketing"), color: "#5b6b76", confirmed: false },
    { label: "الرسوم الحكومية", amount: totals.government, color: "#9db0bc", confirmed: true },
    { label: "تكاليف العقار الإضافية", amount: totals.property, color: "#475763", confirmed: false },
  ];
}
