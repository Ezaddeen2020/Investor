"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { CardTitle, Donut, Note, Stat, Table } from "@/components/ui/Primitives";
import { competitors, fitFactors, hourlyTraffic } from "@/data/market";
import { districtStats } from "@/data/properties";
import { formatNumber } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import { ConfidenceSplit, CostPanel, NextActions, Rows } from "./CostPanel";
import { CafeOnly } from "./CafeOnly";
import { JourneyShell } from "./JourneyShell";
import styles from "./steps.module.css";

export function MarketStep() {
  const { property, totals, budget } = useProject();
  const stats = districtStats[property.district];
  const confirmed = totals.government + totals.equipment + totals.rent;
  const cumulative = confirmed + totals.property;
  const hasSample = property.district === "الراجحي";

  const aside = (
    <CostPanel amount={cumulative} budget={budget}>
      <ConfidenceSplit confirmed={confirmed} total={cumulative} />
      <Rows items={[
        { label: "الرسوم الحكومية", value: totals.government },
        { label: "المعدات", value: totals.equipment },
        { label: "الإيجار السنوي", value: totals.rent },
        { label: "تكاليف العقار", value: totals.property },
      ]} />
      <Note><b>ملاحظة:</b> هذه الخطوة تحليلية ولا تضيف تكلفة.</Note>
      <NextActions next="/journey/budget" label="التالي: الميزانية والجدوى" cart="عرض سلة التكاليف" />
    </CostPanel>
  );

  return (
    <JourneyShell step={5} title="دراسة السوق والمنافسين" subtitle="تحليل المنطقة قبل أن تلتزم بعقد الإيجار" aside={aside}>
      <Card className={styles.between}>
        <p>
          <span className={styles.muted}>الموقع المرشح: </span>
          <b>محل {property.area} م² · حي {property.district} · {formatNumber(property.annualRent)} ر.س سنوياً</b>
        </p>
        <Link href="/journey/properties" className={styles.link}>تغيير الموقع</Link>
      </Card>

      <CafeOnly what="بيانات السوق والمنافسين">
      <div className={styles.cards4}>
        <Stat label="منافسون في 1 كم" value={stats.competitors} color="var(--danger)" />
        <Stat label="متوسط سعر اللاتيه" value="14 ر.س" hint="في نطاق 1 كم" />
        <Stat label="الكثافة السكانية" value="عالية" hint="حي سكني نشط" color="var(--blue)" />
        <Stat label="الطلب اليومي المتوقع" value="~180 عميلاً" hint="تقديري" />
      </div>

      <div className={styles.cards2}>
        <Card>
          <CardTitle title="ملاءمة النشاط للموقع" />
          <div className={styles.fit}>
            <Donut size={140} segments={[{ value: stats.fit, color: "var(--blue)" }, { value: 100 - stats.fit, color: "var(--tint)" }]}>
              <strong>{stats.fit}%</strong>
              <span>ملاءمة الموقع</span>
            </Donut>
            <dl>
              {fitFactors.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}%</dd></div>
              ))}
            </dl>
          </div>
        </Card>
        <Card>
          <CardTitle title="ذروة الحركة بالساعة" />
          <div className={styles.bars}>
            {hourlyTraffic.map((h) => (
              <div key={h.hour}>
                <span style={{ height: `${h.value}%`, background: h.value >= 80 ? "var(--gold)" : "#3f8fb0" }} />
                <small>{h.hour}</small>
              </div>
            ))}
          </div>
          <p className={styles.muted}>ذروة المساء 6 – 10 م · أيام الإجازة أعلى 30%</p>
        </Card>
      </div>

      {hasSample ? (
        <>
          <Card>
            <CardTitle title="المنافسون القريبون" subtitle="مرتبون بالأقرب · تقييماتهم من منصات الخرائط" />
            <Table head={["المنافس", "المسافة", "التقييم", "سعر اللاتيه", "نقطة ضعف تستفيد منها"]}>
              {competitors.map((c) => (
                <tr key={c.name}>
                  <td><b>{c.name}</b></td>
                  <td>{c.distance} م</td>
                  <td>{c.rating.toFixed(1)}</td>
                  <td>{c.lattePrice} ر.س</td>
                  <td>{c.weakness}</td>
                </tr>
              ))}
            </Table>
          </Card>
          <div className={styles.cards2}>
            <Note><b>فرصة:</b> لا يوجد مقهى مختص يفتح قبل 7 صباحاً في نطاقك، فافتح الساعة 6 صباحاً واستهدف الموظفين.</Note>
            <Note><b>فرصة:</b> ثلاثة منافسين قريبون يغلقون قبل 11 مساءً. تمديد ساعات العمل يمنحك ميزة.</Note>
          </div>
        </>
      ) : (
        <Note>تفاصيل المنافسين في حي {property.district} غير متوفرة في البيانات التجريبية.</Note>
      )}
      </CafeOnly>
    </JourneyShell>
  );
}
