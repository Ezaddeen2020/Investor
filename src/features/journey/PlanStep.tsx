"use client";

import { Card } from "@/components/ui/Card";
import { DemoButton } from "@/components/ui/DemoButton";
import { CardTitle, Note, Stat, Table } from "@/components/ui/Primitives";
import { timeline, weeks } from "@/data/plan";
import { sum } from "@/lib/calc";
import { formatNumber } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import { ConfidenceSplit, CostPanel, NextActions, Rows } from "./CostPanel";
import { JourneyShell } from "./JourneyShell";
import plan from "./Plan.module.css";
import styles from "./steps.module.css";

export function PlanStep() {
  const { staff: hiring, totals, budget, costItems, excludedIds } = useProject();
  const marketing = costItems.find((i) => i.id === "marketing")?.amount ?? 0;
  const purchases = costItems.filter((i) => i.category === "equipment" && !excludedIds.includes(i.id));
  const staff = sum(hiring, (h) => h.count);
  const payroll = sum(hiring, (h) => h.count * h.salary);

  const aside = (
    <CostPanel amount={totals.total} budget={budget}>
      <ConfidenceSplit confirmed={totals.confirmed} total={totals.total} />
      <Rows items={[
        { label: "معدات (توريد 10 أيام)", value: totals.equipment },
        { label: "رواتب أول شهر", value: payroll },
        { label: "تسويق افتتاحي", value: marketing },
      ]} />
      <Note><b>نصيحة وقت:</b> اطلب المعدات قبل انتهاء التراخيص بأسبوع لتوفّر أسبوعين من الإيجار الفارغ.</Note>
      <NextActions next="/journey/final" label="التالي: البيانات النهائية" cart="عرض سلة التكاليف" />
    </CostPanel>
  );

  return (
    <JourneyShell step={7} title="خطة التنفيذ والتجهيز" subtitle="ترتيب المشتريات والتركيب والتوظيف والتسويق حتى الافتتاح" aside={aside}>
      <div className={styles.cards3}>
        <Stat label="مدة التنفيذ" value="9 أسابيع" />
        <Stat label="الافتتاح المتوقع" value="20 فبراير 2027" />
        <Stat label="عدد المهام" value="9 مراحل" hint="48 مهمة فرعية" />
      </div>

      <Card>
        <CardTitle title="الجدول الزمني للتنفيذ" subtitle="يُبنى من اختياراتك: مدد التوريد والتراخيص ومساحة المحل" />
        <div className={plan.scroll}>
          <div className={plan.gantt}>
            <div className={plan.row}>
              <span />
              <div className={plan.weeks}>{weeks.map((w) => <small key={w}>{w}</small>)}</div>
            </div>
            {timeline.map((t) => (
              <div key={t.task} className={plan.row}>
                <b>{t.task}</b>
                <div className={plan.weeks}>
                  <span
                    className={plan.bar}
                    style={{ gridColumn: `${t.start + 1} / span ${t.length}`, background: t.color }}
                    role="img"
                    aria-label={`من ${weeks[t.start]} لمدة ${t.length} أسابيع`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className={styles.cards2}>
        <Card className={styles.stack}>
          <CardTitle title="قائمة المشتريات من خطوتك السابقة" />
          <Table head={["الصنف", "التفاصيل", "المبلغ (ر.س)"]}>
            {purchases.map((p) => (
              <tr key={p.id}><td>{p.name}</td><td>{p.detail}</td><td>{formatNumber(p.amount)}</td></tr>
            ))}
          </Table>
          <DemoButton>طلب عروض أسعار من الموردين</DemoButton>
        </Card>
        <Card className={styles.stack}>
          <CardTitle title="خطة التوظيف والتدريب" />
          <Table head={["الوظيفة", "العدد", "الراتب الشهري"]}>
            {hiring.map((h) => (
              <tr key={h.id}>
                <td>{h.role}</td>
                <td>{h.count}</td>
                <td>{formatNumber(h.salary)}{h.count > 1 && ` × ${h.count}`}</td>
              </tr>
            ))}
            <tr><td><b>الإجمالي</b></td><td><b>{staff}</b></td><td><b>{formatNumber(payroll)}</b></td></tr>
          </Table>
          <p className={styles.muted}>تدريب أسبوعان قبل الافتتاح · حملة تسويق افتتاحي: وسائل التواصل + عرض الأسبوع الأول</p>
        </Card>
      </div>
    </JourneyShell>
  );
}
