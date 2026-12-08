"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/Controls";
import { Badge, CardTitle, Note, Stat, Table } from "@/components/ui/Primitives";
import { propertyCosts } from "@/lib/calc";
import { formatNumber, formatSAR } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import type { LeaseTerms } from "@/types";
import { CostBox, CostPanel, NextActions, Rows } from "./CostPanel";
import { JourneyShell } from "./JourneyShell";
import styles from "./steps.module.css";

const yesNo = [{ value: true, label: "نعم" }, { value: false, label: "لا" }];
const scheduleNames: Record<LeaseTerms["installments"], string> = { 1: "سنوي", 2: "نصف سنوي", 4: "ربع سنوي", 12: "شهري" };

export function PropertyCostsStep() {
  const { property, lease, setLease, totals, budget } = useProject();
  const costs = propertyCosts(property, lease);
  const set = <K extends keyof LeaseTerms>(key: K) => (value: LeaseTerms[K]) => setLease({ ...lease, [key]: value });

  const rows = [
    { name: "الدفعة المقدمة للإيجار", hint: "جزء من الإيجار السنوي (لا تُضاف مرتين)", method: `الإيجار ÷ ${lease.installments} · ${scheduleNames[lease.installments]}`, amount: costs.advance, type: "ضمن الإيجار" },
    { name: "تأمين الإيجار", hint: "يطلبه المالك · يُسترد عند انتهاء العقد", method: `${lease.depositRate * 100}% من الإيجار السنوي`, amount: costs.deposit, type: "قابل للاسترداد" },
    { name: "عمولة الوسيط العقاري", hint: "تُدفع مرة واحدة", method: "2.5% من الإيجار السنوي", amount: costs.broker, type: "تكلفة" },
    { name: "رسوم توثيق عقد الإيجار", hint: "تقديرية", method: "رسم ثابت", amount: costs.registration, type: "تكلفة" },
    { name: "تأمين الخدمات والمرافق", hint: "كهرباء ومياه · يُسترد", method: "مبلغ مقطوع", amount: costs.utilities, type: "قابل للاسترداد" },
  ];

  const aside = (
    <CostPanel title="تكاليف العقار الإضافية" amount={costs.extras} hint={`قابل للاسترداد منها ${formatSAR(costs.refundable)}`}>
      <CostBox title="التكلفة التراكمية للمشروع" amount={totals.government + totals.equipment + totals.rent + totals.property} budget={budget} />
      <Rows items={[
        { label: "الإيجار السنوي", value: property.annualRent },
        { label: "تأمين الإيجار", value: costs.deposit },
        { label: "عمولة الوسيط", value: costs.broker },
        { label: "التوثيق والخدمات", value: costs.registration + costs.utilities },
      ]} />
      <p className={styles.small}>الإيجار السنوي {formatNumber(property.annualRent)} محسوب أصلاً في تكلفتك.</p>
      <NextActions next="/journey/market" label="التالي: دراسة السوق" cart="إضافة إلى سلة التكاليف" />
    </CostPanel>
  );

  return (
    <JourneyShell step={4} eyebrow="الخطوة 4 من 8 · تكاليف العقار والموقع" title="العقار والموقع · حاسبة التكاليف" subtitle="ما ستدفعه فعلياً عند توقيع عقد الإيجار، وما هو قابل للاسترداد" aside={aside}>
      <Card className={styles.between}>
        <div>
          <small className={styles.muted}>المحل المختار · حي {property.district}</small>
          <p><b>محل تجاري {property.area} م² · {property.street}</b></p>
          <small className={styles.muted}>{formatNumber(property.pricePerMeter)} ر.س / م² · واجهة {property.frontage} م</small>
        </div>
        <div>
          <small className={styles.muted}>الإيجار السنوي</small>
          <p className={styles.big}>{formatSAR(property.annualRent)}</p>
        </div>
        <Link href="/journey/properties" className={styles.link}>تغيير</Link>
      </Card>

      <Card className={styles.stack}>
        <CardTitle title="شروط عقد الإيجار" />
        <ChoiceGroup label="جدولة دفع الإيجار" value={lease.installments} onChange={set("installments")} options={([1, 2, 4, 12] as const).map((v) => ({ value: v, label: scheduleNames[v] }))} />
        <ChoiceGroup label="تأمين الإيجار (إن طلبه المالك)" value={lease.depositRate} onChange={set("depositRate")} options={[{ value: 0, label: "بدون" }, { value: 0.05, label: "5%" }, { value: 0.1, label: "10%" }]} />
        <div className={styles.row}>
          <ChoiceGroup label="وسيط عقاري" value={lease.broker} onChange={set("broker")} options={yesNo} />
          <ChoiceGroup label="توثيق عقد الإيجار" value={lease.registration} onChange={set("registration")} options={yesNo} />
          <ChoiceGroup label="تأمين الخدمات (كهرباء ومياه)" value={lease.utilitiesDeposit} onChange={set("utilitiesDeposit")} options={[{ value: true, label: "مطلوب" }, { value: false, label: "غير مطلوب" }]} />
        </div>
      </Card>

      <div className={styles.cards3}>
        <Stat dark label="النقد المطلوب عند التوقيع" value={formatSAR(costs.cashAtSigning)} hint="الدفعة المقدمة + التكاليف الإضافية" />
        <Stat label="تكاليف إضافية على الإيجار" value={formatSAR(costs.extras)} hint="تُضاف لميزانية المشروع" />
        <Stat label="قابل للاسترداد لاحقاً" value={formatSAR(costs.refundable)} hint="تأمين الإيجار + الخدمات" color="var(--blue)" />
      </div>

      <Card>
        <CardTitle title="تفصيل التكاليف" />
        <Table head={["البند", "طريقة الحساب", "المبلغ (ر.س)", "النوع"]}>
          {rows.map((row) => (
            <tr key={row.name}>
              <td><b>{row.name}</b><small>{row.hint}</small></td>
              <td>{row.method}</td>
              <td><b>{formatNumber(row.amount)}</b></td>
              <td><Badge tone={row.type === "تكلفة" ? "neutral" : "info"}>{row.type}</Badge></td>
            </tr>
          ))}
          <tr>
            <td colSpan={2}><b>إجمالي التكاليف الإضافية للعقار</b></td>
            <td colSpan={2} className={styles.big}>{formatSAR(costs.extras)}</td>
          </tr>
        </Table>
      </Card>
      <Note><b>ملاحظة:</b> الدفعة المقدمة جزء من الإيجار السنوي ولا تُضاف مرتين لميزانيتك، وإنما تظهر لتعرف النقد المطلوب عند التوقيع. الرسوم تقديرية وتُحدَّث.</Note>
    </JourneyShell>
  );
}
