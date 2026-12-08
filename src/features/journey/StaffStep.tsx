"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Counter } from "@/components/ui/Counter";
import { Badge, CardTitle, Note, Table } from "@/components/ui/Primitives";
import { governmentFees } from "@/lib/calc";
import { formatNumber, formatSAR } from "@/lib/format";
import { staffCosts, staffTotals } from "@/lib/staff";
import { useProject } from "@/store/ProjectStore";
import { CostPanel, NextActions, Rows } from "./CostPanel";
import { JourneyShell } from "./JourneyShell";
import { StaffRequirements } from "./StaffRequirements";
import staffStyles from "./Staff.module.css";
import styles from "./steps.module.css";

export function StaffStep() {
  const { project, staff, setStaffRole, addStaffRole, removeStaffRole, requirements, insurance, setInsurance, smallExemption, setSmallExemption, setup, property } = useProject();
  const totals = staffTotals(staff);
  const costs = staffCosts(staff, insurance, smallExemption, requirements);
  const certificates = governmentFees(setup, property.area).find((f) => f.id === "health")?.amount ?? 0;

  const rows = [
    { label: "الرواتب", value: costs.salaries, note: "عدد × راتب × 12", sure: "حسب إدخالك" },
    { label: "التأمينات الاجتماعية (حصة صاحب العمل)", value: costs.gosi, note: "11.75% للسعودي · 2% للوافد", sure: "تقديري" },
    { label: "المقابل المالي للوافدين", value: costs.levy, note: "700 أو 800 ريال شهرياً", sure: "تقديري" },
    { label: "رخص العمل", value: costs.permits, note: "100 ريال لكل وافد", sure: "تقديري" },
    { label: "الإقامة", value: costs.iqama, note: "650 ريال لكل وافد", sure: "تأكد من المدة" },
    { label: "التأمين الصحي", value: costs.insurance, note: "السعر الذي تدخله × عدد الموظفين", sure: "حسب إدخالك" },
    { label: "تكاليف أضفتها", value: costs.extra, note: "مجموع تكاليف المتطلبات المضافة أو المعدلة", sure: "حسب إدخالك" },
  ];

  const aside = (
    <CostPanel title="تكلفة الموظفين السنوية" amount={costs.total} hint={`${totals.count} موظفين · ${totals.saudi} سعوديين · ${totals.expat} وافدين`}>
      <Rows items={rows.map((r) => ({ label: r.label, value: r.value }))} />
      <Note>تكلفة تشغيلية سنوية، <b>لا تدخل في إجمالي تأسيس المشروع</b>. الذي يدخل فيه هو الشهادات الصحية: {formatSAR(certificates)}.</Note>
      <NextActions next="/journey/properties" label="التالي: استكشاف العقارات" cart="عرض سلة التكاليف" />
    </CostPanel>
  );

  return (
    <JourneyShell step={3} title="الموظفون ومتطلباتهم النظامية" subtitle={`حدد فريق مشروع ${project.name} واعرف ما يلزمه رسمياً`} aside={aside}>
      <Card className={styles.stack}>
        <CardTitle title="فريق العمل" subtitle="أضف أو عدّل أو احذف الوظائف" />
        {staff.map((role) => (
          <div key={role.id} className={staffStyles.role}>
            <label>
              الوظيفة
              <input value={role.role} onChange={(e) => setStaffRole(role.id, { role: e.target.value })} />
            </label>
            <Counter label="العدد" unit="" min={0} max={30} value={role.count} onChange={(count) => setStaffRole(role.id, { count, saudi: Math.min(role.saudi, count) })} />
            <Counter label="منهم سعوديون" unit="" min={0} max={role.count} value={role.saudi} onChange={(saudi) => setStaffRole(role.id, { saudi })} />
            <label>
              الراتب الشهري (ر.س)
              <input type="number" min={0} step={100} value={role.salary} onChange={(e) => setStaffRole(role.id, { salary: Math.max(0, Number(e.target.value)) })} />
            </label>
            <button type="button" className={staffStyles.delete} onClick={() => removeStaffRole(role.id)} aria-label={`حذف وظيفة ${role.role}`}>حذف</button>
          </div>
        ))}
        <Button variant="outline" onClick={() => addStaffRole({ id: `role-${Date.now()}`, role: "وظيفة جديدة", count: 1, saudi: 0, salary: 4000 })}>
          + إضافة وظيفة
        </Button>
        <label className={styles.range}>
          <span>التأمين الصحي السنوي للموظف الواحد (أدخل عرض السعر الذي حصلت عليه)</span>
          <input className={styles.input} type="number" min={0} step={100} value={insurance} onChange={(e) => setInsurance(Math.max(0, Number(e.target.value)))} />
        </label>
        <label>
          <input type="checkbox" checked={smallExemption} onChange={(e) => setSmallExemption(e.target.checked)} />{" "}
          منشأة صغيرة (9 فأقل مع المالك) والمالك متفرغ: احسب إعفاء المقابل المالي
        </label>
        {smallExemption && <Note danger>سريان هذا الإعفاء ومدته غير مؤكدين لعام 2027. تحقّق من منصة قوى قبل الاعتماد عليه.</Note>}
      </Card>

      <StaffRequirements />

      <Card>
        <CardTitle title="حساب التكلفة السنوية" />
        <Table head={["البند", "طريقة الحساب", "المبلغ (ر.س)", "درجة التأكد"]}>
          {rows.map((r) => (
            <tr key={r.label}>
              <td><b>{r.label}</b></td>
              <td>{r.note}</td>
              <td><b>{formatNumber(r.value)}</b></td>
              <td><Badge tone="neutral">{r.sure}</Badge></td>
            </tr>
          ))}
          <tr><td colSpan={2}><b>الإجمالي السنوي</b></td><td colSpan={2} className={styles.big}>{formatSAR(costs.total)}</td></tr>
        </Table>
      </Card>
      <Note danger><b>تنبيه:</b> هذه الصفحة إرشادية وليست استشارة قانونية. الأنظمة والرسوم تتغير، فتحقّق من كل بند لدى جهته قبل اتخاذ القرار.</Note>
    </JourneyShell>
  );
}
