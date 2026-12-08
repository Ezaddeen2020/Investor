/**
 * متطلبات الموظفين وتكاليفهم التقديرية.
 * آخر مراجعة للمصادر: ديسمبر 2026. الأنظمة والرسوم تتغير، ويجب أن يراجعها
 * مختص قبل نشر المنصة.
 */
export interface StaffRole {
  id: string;
  role: string;
  count: number;
  /** عدد السعوديين من count */
  saudi: number;
  salary: number;
}

export interface StaffRequirement {
  id: string;
  name: string;
  detail: string;
  who: string;
  source: string;
  url: string;
  /** تكلفة سنوية يضيفها المستثمر، فوق المحسوب تلقائياً */
  yearly: number;
}

export const staffRates = {
  /** حصة صاحب العمل: معاشات 9% + أخطار 2% + ساند 0.75%. أعلى للمشتركين بعد يوليو 2024 */
  gosiSaudi: 0.1175,
  gosiExpat: 0.02,
  workPermitYearly: 100,
  levyMonthly: 700,
  levyExtraMonthly: 800,
  iqamaYearly: 650,
};

export function staffTotals(staff: StaffRole[]) {
  const count = staff.reduce((t, r) => t + r.count, 0);
  const saudi = staff.reduce((t, r) => t + r.saudi, 0);
  return { count, saudi, expat: count - saudi };
}

export function staffCosts(
  staff: StaffRole[], insurancePerPerson: number, smallExemption: boolean, requirements: StaffRequirement[],
) {
  // حذف متطلب من القائمة يوقف حساب تكلفته
  const listed = new Set(requirements.map((r) => r.id));
  const only = (id: string, value: number) => (listed.has(id) ? value : 0);
  const extra = requirements.reduce((t, r) => t + r.yearly, 0);
  const { count, saudi, expat } = staffTotals(staff);
  const salaries = 12 * staff.reduce((t, r) => t + r.count * r.salary, 0);
  const gosi = 12 * staff.reduce(
    (t, r) => t + r.salary * (r.saudi * staffRates.gosiSaudi + (r.count - r.saudi) * staffRates.gosiExpat),
    0,
  );
  // إعفاء المنشآت الصغيرة (9 مع المالك): وافدان، أو أربعة إذا كان بينهم موظف سعودي
  const exempt = smallExemption && count + 1 <= 9 ? (saudi > 0 ? 4 : 2) : 0;
  const charged = Math.max(0, expat - exempt);
  const base = Math.min(charged, saudi);
  const levy = 12 * (base * staffRates.levyMonthly + (charged - base) * staffRates.levyExtraMonthly);
  const permits = expat * staffRates.workPermitYearly;
  const iqama = expat * staffRates.iqamaYearly;
  const insurance = count * insurancePerPerson;
  const result = {
    salaries,
    gosi: only("gosi", Math.round(gosi)),
    levy: only("permit", levy),
    permits: only("permit", permits),
    iqama: only("iqama", iqama),
    insurance: only("insurance", insurance),
    extra,
  };
  return { ...result, total: Math.round(Object.values(result).reduce((t, v) => t + v, 0)) };
}

export const defaultStaffRequirements: StaffRequirement[] = [
  { id: "contracts", yearly: 0, name: "توثيق عقود العمل", detail: "لكل موظف سعودي ووافد. مستهدف التوثيق 90% من العقود منذ 30 يونيو 2026.", who: "الكل", source: "منصة قوى", url: "https://qiwa.sa" },
  { id: "gosi", yearly: 0, name: "التسجيل في التأمينات الاجتماعية", detail: "السعودي: معاشات وأخطار وساند. الوافد: أخطار مهنية 2% على صاحب العمل.", who: "الكل", source: "التأمينات الاجتماعية", url: "https://www.gosi.gov.sa" },
  { id: "wages", yearly: 0, name: "حماية الأجور", detail: "صرف الرواتب ورفعها عبر منصة مدد.", who: "الكل", source: "منصة مدد", url: "https://mudad.com.sa" },
  { id: "insurance", yearly: 0, name: "التأمين الصحي", detail: "إلزامي للعاملين في القطاع الخاص. السعر حسب عرض شركة التأمين.", who: "الكل", source: "مجلس الضمان الصحي", url: "https://chi.gov.sa" },
  { id: "certificate", yearly: 0, name: "الشهادة الصحية", detail: "للعاملين في الأغذية والحلاقة: فحص طبي وتثقيف صحي ثم إصدار الشهادة.", who: "الكل", source: "منصة بلدي", url: "https://balady.gov.sa" },
  { id: "permit", yearly: 0, name: "رخصة العمل والمقابل المالي", detail: "100 ريال سنوياً للرخصة، ومقابل 700 أو 800 ريال شهرياً عن العامل.", who: "الوافدون", source: "منصة قوى", url: "https://qiwa.sa" },
  { id: "iqama", yearly: 0, name: "الإقامة والفحص الطبي", detail: "فحص طبي في مركز معتمد ثم إصدار الإقامة أو تجديدها.", who: "الوافدون", source: "أبشر أعمال", url: "https://www.absher.sa" },
  { id: "saudization", yearly: 0, name: "نسبة التوطين (نطاقات)", detail: "تختلف حسب النشاط وحجم المنشأة، وبعض المهن مقصورة على السعوديين. تحقّق قبل التوظيف.", who: "المنشأة", source: "منصة قوى", url: "https://qiwa.sa" },
];
