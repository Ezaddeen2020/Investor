import type { IconName } from "@/components/ui/Icon";

export const alerts: { icon: IconName; title: string; detail: string; when: string }[] = [
  { icon: "trend", title: "انخفض سعر ماكينة الإسبريسو 6%", detail: "من 3,349 إلى 3,149 ر.س · Al Saif Gallery", when: "اليوم" },
  { icon: "pin", title: "محل جديد في حي الراجحي", detail: "70 م² · 66,500 ر.س سنوياً · أقل من اختيارك", when: "أمس" },
  { icon: "bank", title: "تحديث في رسوم الدفاع المدني", detail: "رسم الشهادة أصبح 700 ر.س", when: "قبل 3 أيام" },
];

export const weeklyTasks = [
  { title: "اختيار الموقع", when: "منجز", done: true },
  { title: "مراجعة 6 منافسين قريبين", when: "غداً", done: false },
  { title: "حجز الاسم التجاري", when: "الأحد", done: false },
  { title: "طلب عروض أسعار للمعدات", when: "الثلاثاء", done: false },
];

export const savedLocations = [
  { name: "محل 80 م² · الراجحي", status: "المختار", rent: 76_000, fit: 86 },
  { name: "محل 80 م² · العليا", status: "مرشح", rent: 100_000, fit: 78 },
];
