"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DemoButton } from "@/components/ui/DemoButton";
import { CardTitle, Donut, Note, Stat, Table } from "@/components/ui/Primitives";
import { formatNumber, formatSAR } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import { budgetRows } from "./costGroups";
import { JourneyShell } from "./JourneyShell";
import final from "./Final.module.css";
import styles from "./steps.module.css";

export function FinalStep() {
  const { project, city, property, budget, setBudget, seats, applySeats, setup, totals, costItems, excludedIds } = useProject();
  const [form, setForm] = useState({ budget, seats });

  const apply = (event: React.FormEvent) => {
    event.preventDefault();
    setBudget(form.budget);
    if (project.seats) applySeats(form.seats);
  };

  const rows = budgetRows(totals, costItems);
  // الخطة النهائية تدمج المواد والتسويق في بند واحد
  const summary = [
    rows[0],
    { ...rows[1], label: "التجهيز والديكور" },
    { ...rows[2], label: "المعدات والأثاث" },
    { ...rows[3], label: "احتياطي تشغيلي" },
    { ...rows[4], label: "مواد وتسويق", amount: rows[4].amount + rows[5].amount },
    { ...rows[6], label: "رسوم حكومية" },
    { ...rows[7], label: "تكاليف العقار" },
  ];

  const fixed = [
    { label: "المدينة", value: city },
    { label: "الحي", value: property.district },
    { label: "نوع النشاط", value: project.name },
    { label: "المساحة", value: `${property.area} م²` },
    { label: "موعد الافتتاح", value: "20 فبراير 2027" },
    { label: "عدد العاملين", value: String(setup.workers) },
  ];
  const editable = [
    { key: "budget", label: "الميزانية (ر.س)", min: 1 },
    ...(project.seats ? [{ key: "seats", label: "عدد المقاعد", min: 4 } as const] : []),
  ] as const;

  return (
    <JourneyShell step={8} title="البيانات النهائية وخطتك المخصصة" subtitle="أكّد بياناتك واحصل على الخطة الكاملة">
      <Card>
        <CardTitle title="البيانات النهائية للمشروع" subtitle="أكّد بياناتك لتُخصَّص الخطة بها" />
        <form className={final.form} onSubmit={apply}>
          {fixed.map((f) => (
            <label key={f.label}>
              <span>{f.label}</span>
              <input className={styles.input} value={f.value} readOnly />
            </label>
          ))}
          {editable.map((f) => (
            <label key={f.key}>
              <span>{f.label}</span>
              <input
                className={styles.input}
                type="number"
                required
                min={f.min}
                value={form[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: Number(e.target.value) })}
              />
            </label>
          ))}
          <Button type="submit">تخصيص الخطة النهائية</Button>
        </form>
        {project.seats && <Note><b>أثر المقاعد:</b> {seats} مقعداً تعني {Math.ceil(seats / 4)} طاولات و{seats} كرسياً، وتتحدّث التقديرات عند التخصيص.</Note>}
      </Card>

      <Card className={styles.stack}>
        <div className={styles.between}>
          <div>
            <small className={styles.muted}>الخطة النهائية · رقم المرجع MS-2026-00412 (مثال)</small>
            <h2>{project.name} · {property.district} · {city}</h2>
          </div>
          <span className={final.qr}>رمز التحقق</span>
        </div>
        <div className={styles.cards4}>
          <Stat label="رأس المال المطلوب" value={formatSAR(totals.total)} />
          <Stat label="الافتتاح المتوقع" value="20 فبراير 2027" />
          <Stat label="الاسترداد التقديري" value={project.id === "cafe" ? "14 شهراً" : "—"} />
          <Stat label="الجاهزية" value={project.id === "cafe" ? "82%" : "—"} color="var(--blue)" />
        </div>
        <div className={final.summary}>
          <Donut segments={summary.map((r) => ({ value: r.amount, color: r.color }))}>
            <span>الإجمالي</span>
            <strong>{formatNumber(totals.total)}</strong>
          </Donut>
          <ul>
            {summary.map((r) => (
              <li key={r.label}>
                <span><span style={{ color: r.color }}>■ </span>{r.label}</span>
                <b>{formatNumber(r.amount)}</b>
              </li>
            ))}
          </ul>
          <Note>
            <b>ملخص القرارات</b><br />
            النشاط: {project.name}<br />
            الموقع: محل {property.area} م² · {property.district}<br />
            {project.seats ? `المقاعد: ${seats} · ` : ""}العاملون: {setup.workers}<br />
            التراخيص: 7 · المدة 7 – 10 أيام
          </Note>
        </div>
        <div>
          <CardTitle
            title="المعدات والأثاث"
            subtitle="المنتجات المختارة في الخطوة 2"
          />
          <Table head={["الصنف", "التفاصيل", "المبلغ (ر.س)"]}>
            {costItems
              .filter((i) => i.category === "equipment" && !excludedIds.includes(i.id))
              .map((i) => (
                <tr key={i.id}><td><b>{i.name}</b></td><td>{i.detail}</td><td>{formatNumber(i.amount)}</td></tr>
              ))}
          </Table>
        </div>
        <div className={`${styles.cards4} ${final.actions}`}>
          <Button onClick={() => window.print()}>تحميل التقرير الموثّق PDF</Button>
          <DemoButton variant="outline">شارك مع شريك</DemoButton>
          <DemoButton variant="outline">اطلب تمويلاً</DemoButton>
          <ButtonLink href="/my-project" variant="soft">إلى اختيار المشروع</ButtonLink>
        </div>
      </Card>
    </JourneyShell>
  );
}
