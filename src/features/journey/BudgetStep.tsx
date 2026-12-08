"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/Controls";
import { Badge, CardTitle, Donut, Note, Stat, Table } from "@/components/ui/Primitives";
import { formatNumber, formatSAR } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import { ConfidenceSplit, CostPanel, NextActions, Rows } from "./CostPanel";
import { budgetRows } from "./costGroups";
import { CafeOnly } from "./CafeOnly";
import { JourneyShell } from "./JourneyShell";
import styles from "./steps.module.css";

// سيناريوهات تجريبية: قيم "متوقع" من التصميم، والبقية افتراضية
const scenarios = {
  low: { profit: 11_400, months: 20 },
  expected: { profit: 16_267, months: 14 },
  high: { profit: 20_800, months: 11 },
};
type Scenario = keyof typeof scenarios;

export function BudgetStep() {
  const { totals, costItems, budget } = useProject();
  const [scenario, setScenario] = useState<Scenario>("expected");
  const rows = budgetRows(totals, costItems);
  const remaining = budget - totals.total;
  const result = scenarios[scenario];
  const share = (v: number) => (totals.total ? (v / totals.total) * 100 : 0).toFixed(1);

  const aside = (
    <CostPanel amount={totals.total} budget={budget}>
      <ConfidenceSplit confirmed={totals.confirmed} total={totals.total} />
      <Rows items={[
        { label: "معدات وأثاث", value: totals.equipment },
        { label: "إيجار", value: totals.rent },
        { label: "تجهيز وديكور", value: totals.fitout },
        { label: "احتياطي ومواد وتسويق", value: totals.preopening },
        { label: "رسوم حكومية", value: totals.government },
        { label: "تكاليف عقار", value: totals.property },
      ]} />
      <Note><b>ملاحظة:</b> أرقام التجهيز والاحتياطي تقديرية وتتحول لمؤكدة حين تُدخل عروض الأسعار.</Note>
      <NextActions next="/journey/plan" label="التالي: خطة التنفيذ" cart="عرض سلة التكاليف" />
    </CostPanel>
  );

  return (
    <JourneyShell step={6} title="الميزانية والجدوى التأسيسية" subtitle="رأس المال المطلوب قبل الافتتاح وتفصيله" aside={aside}>
      <div className={styles.cards4}>
        <Stat label="رأس المال المطلوب" value={formatSAR(totals.total)} />
        <Stat label="ميزانيتك" value={formatSAR(budget)} />
        <Stat label="المتبقي" value={formatSAR(remaining)} hint={remaining >= 0 ? "ضمن الميزانية" : "تجاوزت الميزانية"} color={remaining >= 0 ? "var(--blue)" : "var(--danger)"} />
        <Stat label="نسبة الأرقام المؤكدة" value={`${totals.total ? Math.round((totals.confirmed / totals.total) * 100) : 0}%`} hint="الباقي تقديري" color="var(--blue)" />
      </div>

      <div className={styles.chartTable}>
        <Card>
          <CardTitle title="توزيع رأس المال" />
          <Donut size={200} segments={rows.map((r) => ({ value: r.amount, color: r.color }))}>
            <span>رأس المال المطلوب</span>
            <strong>{formatNumber(totals.total)}</strong>
          </Donut>
        </Card>
        <Card>
          <CardTitle title="تفصيل التكاليف التأسيسية" />
          <Table head={["البند", "النسبة", "المبلغ (ر.س)", "النوع"]}>
            {rows.map((row) => (
              <tr key={row.label}>
                <td><span style={{ color: row.color }}>■ </span>{row.label}</td>
                <td>{share(row.amount)}%</td>
                <td><b>{formatNumber(row.amount)}</b></td>
                <td><Badge tone={row.confirmed ? "info" : "neutral"}>{row.confirmed ? "مؤكدة" : "تقديرية"}</Badge></td>
              </tr>
            ))}
            <tr><td><b>الإجمالي</b></td><td>100%</td><td colSpan={2}><b>{formatNumber(totals.total)}</b></td></tr>
          </Table>
        </Card>
      </div>

      <CafeOnly what="الجدوى والتوصيات">
      <div className={styles.cards2}>
        <Card className={styles.stack}>
          <CardTitle title="الجدوى التأسيسية (اختيارية)" />
          <ChoiceGroup<Scenario> label="السيناريو" hideLabel value={scenario} onChange={setScenario} options={[{ value: "low", label: "متحفظ" }, { value: "expected", label: "متوقع" }, { value: "high", label: "متفائل" }]} />
          <svg viewBox="0 0 200 90" role="img" aria-label={`التعادل في الشهر ${result.months}`}>
            <line x1="0" y1="45" x2="200" y2="45" stroke="var(--border)" strokeDasharray="3" />
            <line x1="0" y1="80" x2="200" y2="10" stroke="var(--blue)" strokeWidth="2" />
            <circle cx="100" cy="45" r="3" fill="var(--gold)" />
          </svg>
          <p><b>التعادل: الشهر {result.months}</b></p>
          <p className={styles.muted}>صافي ربح شهري متوقع {formatSAR(result.profit)} · استرداد خلال {result.months} شهراً</p>
        </Card>
        <Card className={styles.stack}>
          <CardTitle title="3 توصيات توفّر 9,800 ر.س" />
          <ol>
            <li>1. فاوض على دفع الإيجار نصف سنوي.</li>
            <li>2. اختر ثلاجة عرض 100 سم بدل 120 سم.</li>
            <li>3. اشترِ الكاشير ضمن حزمة المعدات (-8%).</li>
          </ol>
          <Note><b>أثر التوفير:</b> خفض التكلفة 4.4% يرفع المتبقي من ميزانيتك إلى {formatSAR(remaining + 9800)}.</Note>
        </Card>
      </div>
      </CafeOnly>
    </JourneyShell>
  );
}
