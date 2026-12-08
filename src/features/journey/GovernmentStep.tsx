"use client";

import { Card } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/Controls";
import { Badge, CardTitle, Note, Table } from "@/components/ui/Primitives";
import { governmentFees, sum } from "@/lib/calc";
import { formatNumber, formatSAR } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import type { BusinessSetup } from "@/types";
import { CostBox, CostPanel, NextActions, Rows } from "./CostPanel";
import { JourneyShell } from "./JourneyShell";
import styles from "./steps.module.css";

type CounterProps = { label: string; value: number; unit: string; min: number; max: number; onChange: (v: number) => void };

function Counter({ label, value, unit, min, max, onChange }: CounterProps) {
  return (
    <div role="group" aria-label={label}>
      <p className={styles.muted}>{label}</p>
      <div className={styles.stepper}>
        <button type="button" aria-label="إنقاص" disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <span><b>{value}</b> {unit}</span>
        <button type="button" aria-label="زيادة" disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}

export function GovernmentStep() {
  const { setup, setSetup, property, totals, budget } = useProject();
  const fees = governmentFees(setup, property.area);
  const total = sum(fees, (f) => f.amount);
  const count = fees.filter((f) => f.amount > 0).length;
  const amountOf = (...ids: string[]) => sum(fees.filter((f) => ids.includes(f.id)), (f) => f.amount);
  const set = <K extends keyof BusinessSetup>(key: K) => (value: BusinessSetup[K]) => setSetup({ ...setup, [key]: value });
  const entityName = setup.entity === "company" ? "شركة" : "مؤسسة فردية";

  const aside = (
    <CostPanel title="إجمالي الرسوم الحكومية" amount={total} hint={`${count} إجراءات · ${entityName}`}>
      <CostBox title="التكلفة التراكمية للمشروع" amount={totals.equipment + totals.rent + totals.property + total} budget={budget} />
      <Rows items={[
        { label: "وزارة التجارة", value: amountOf("name", "cr", "contract") },
        { label: "الغرفة التجارية", value: amountOf("chamber") },
        { label: "أمانة تبوك (بلدية ولوحات)", value: amountOf("municipal", "sign") },
        { label: "الدفاع المدني", value: amountOf("civil") },
        { label: "الصحة والتصاريح الأخرى", value: amountOf("health", "permits") },
      ]} />
      <p className={styles.muted}>المدة المتوقعة: <b>7 – 10 أيام عمل</b> · {count} إجراءات مطلوبة</p>
      <NextActions next="/journey/budget" label="التالي: الميزانية والجدوى" cart="إضافة إلى سلة التكاليف" />
    </CostPanel>
  );

  return (
    <JourneyShell step={5} title="الإجراءات الحكومية · حاسبة الرسوم" subtitle="غيّر بيانات منشأتك وشاهد كل رسم يُحسب أمامك، مع الجهة والمدة" aside={aside}>
      <Card className={styles.stack}>
        <CardTitle title="بيانات منشأتك" />
        <div className={styles.cards2}>
          <ChoiceGroup label="نوع المنشأة" value={setup.entity} onChange={set("entity")} options={[{ value: "individual", label: "مؤسسة فردية" }, { value: "company", label: "شركة" }]} />
          <Counter label="عدد العاملين (شهادات صحية)" unit="عاملين" min={1} max={30} value={setup.workers} onChange={set("workers")} />
          <Counter label="مساحة اللوحة الإعلانية" unit="م²" min={0} max={30} value={setup.signArea} onChange={set("signArea")} />
          <div>
            <p className={styles.muted}>مساحة المحل (من خطوة العقارات)</p>
            <p className={styles.big}>{property.area} م²</p>
          </div>
          <ChoiceGroup label="اشتراك الغرفة التجارية" value={setup.chamber} onChange={set("chamber")} options={[{ value: true, label: "مطلوب" }, { value: false, label: "غير مطلوب" }]} />
          <div role="group" aria-label="تصاريح إضافية">
            <p className={styles.muted}>تصاريح إضافية يفرضها النشاط</p>
            <div className={styles.row}>
              <label><input type="checkbox" checked={setup.outdoorSeating} onChange={(e) => set("outdoorSeating")(e.target.checked)} /> جلسات خارجية +800</label>
              <label><input type="checkbox" checked={setup.delivery} onChange={(e) => set("delivery")(e.target.checked)} /> توصيل طلبات +300</label>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <CardTitle title="الرسوم المحسوبة لمنشأتك" subtitle="الرسوم من جداول الجهات المعلنة · آخر تحديث اليوم 08:30" />
        <Table head={["الإجراء والجهة", "طريقة الحساب", "الرسوم (ر.س)", "المدة"]}>
          {fees.map((fee) => (
            <tr key={fee.id} className={fee.amount ? undefined : styles.dimmed}>
              <td><b>{fee.name}</b><small>{fee.authority}</small></td>
              <td>{fee.method}</td>
              <td><b>{formatNumber(fee.amount)}</b></td>
              <td><Badge tone={fee.amount ? "info" : "neutral"}>{fee.duration}</Badge></td>
            </tr>
          ))}
          <tr>
            <td colSpan={2}><b>إجمالي الرسوم الحكومية</b></td>
            <td colSpan={2} className={styles.big}>{formatSAR(total)}</td>
          </tr>
        </Table>
      </Card>
      <Note><b>تنبيه:</b> المنصة إرشادية ولا تُصدر التراخيص. تُنفَّذ الإجراءات في بوابات الجهات الرسمية، ونتتبع حالتك هنا. الرسوم قابلة للتغيير بقرار الجهة.</Note>
    </JourneyShell>
  );
}
