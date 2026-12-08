"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/Controls";
import { Badge, Note } from "@/components/ui/Primitives";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ConfidenceSplit, CostBox } from "@/features/journey/CostPanel";
import { propertyCosts, sum } from "@/lib/calc";
import { formatNumber, formatSAR } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import type { Confidence, CostCategory } from "@/types";
import styles from "./Cart.module.css";

const categories: { id: CostCategory; label: string; color: string }[] = [
  { id: "government", label: "الإجراءات الحكومية", color: "#9db0bc" },
  { id: "rent", label: "الإيجار", color: "var(--navy)" },
  { id: "property", label: "تكاليف العقار الإضافية", color: "#475763" },
  { id: "equipment", label: "المعدات والأثاث", color: "#0a7aae" },
  { id: "fitout", label: "التجهيز والديكور", color: "var(--blue)" },
  { id: "preopening", label: "ما قبل الافتتاح", color: "var(--gold)" },
];

export function Cart() {
  const { costItems, excludedIds, setExcludedIds, setCustomItems, totals, budget, property, lease, city, activity } = useProject();
  const [filter, setFilter] = useState<Confidence | "all">("all");
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");

  const included = costItems.filter((i) => !excludedIds.includes(i.id));
  const extra = propertyCosts(property, lease);
  const remaining = budget - totals.total;

  const toggle = (id: string) =>
    setExcludedIds(excludedIds.includes(id) ? excludedIds.filter((x) => x !== id) : [...excludedIds, id]);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "سلة التكاليف", url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        setMessage("تم نسخ الرابط");
      }
    } catch {
      // ألغى المستخدم المشاركة أو منعها المتصفح
    }
  };

  const addItem = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const amount = Number(data.get("amount"));
    if (!name || !(amount >= 0)) return;
    setCustomItems((items) => [
      ...items,
      { id: `custom-${items.length + 1}`, category: data.get("category") as CostCategory, name, detail: "بند مخصص", amount, confidence: "estimated" },
    ]);
    setAdding(false);
  };

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.head}>
        <div>
          <small>تقرير التكاليف المالية · المرجع MS-2026-00412 (مثال) · 7 ديسمبر 2026</small>
          <h1>سلة التكاليف · {activity.nameAr} · {property.district} · {city}</h1>
          <p>كل تكلفة في مشروعك باسمها ومبلغها وإجماليها. أزل علامة أي بند لتستبعده من الإجمالي.</p>
        </div>
        <div className={styles.buttons}>
          <Button variant="outline" onClick={() => window.print()}>طباعة</Button>
          <Button variant="outline" onClick={share}>مشاركة</Button>
          <Button onClick={() => window.print()}>تحميل التقرير PDF</Button>
          <span role="status">{message}</span>
        </div>
      </header>

      <ChoiceGroup<Confidence | "all"> label="عرض" hideLabel value={filter} onChange={setFilter} options={[{ value: "all", label: "كل البنود" }, { value: "confirmed", label: "مؤكدة" }, { value: "estimated", label: "تقديرية" }]} />

      <div className={styles.layout}>
        <div className={styles.groups}>
          {categories.map((category) => {
            const items = costItems.filter((i) => i.category === category.id && (filter === "all" || i.confidence === filter));
            if (!items.length) return null;
            const subtotal = sum(items.filter((i) => !excludedIds.includes(i.id)), (i) => i.amount);
            return (
              <section key={category.id} className={styles.group}>
                <header>
                  <h2><span style={{ color: category.color }}>■</span> {category.label}</h2>
                  <small>{items.length} بنود</small>
                  <b>{formatSAR(subtotal)}</b>
                </header>
                <ul>
                  {items.map((item) => (
                    <li key={item.id} className={excludedIds.includes(item.id) ? styles.excluded : undefined}>
                      <label>
                        <input type="checkbox" checked={!excludedIds.includes(item.id)} onChange={() => toggle(item.id)} />
                        <span><b>{item.name}</b><small>{item.detail}</small></span>
                      </label>
                      <Badge tone={item.confidence === "confirmed" ? "info" : "neutral"}>
                        {item.confidence === "confirmed" ? "مؤكد" : "تقديري"}
                      </Badge>
                      <b>{formatNumber(item.amount)}</b>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <aside className={styles.aside}>
          <Card className={styles.summary}>
            <CostBox title="إجمالي التكلفة المالية" amount={totals.total} hint={`${included.length} بنداً محسوباً`} />
            <p className={styles.between}>
              <span>الميزانية {formatSAR(budget)}</span>
              <b>{remaining >= 0 ? "متبقٍ" : "تجاوز"} {formatNumber(Math.abs(remaining))}</b>
            </p>
            <ProgressBar label="من الميزانية" value={(totals.total / budget) * 100} />
            <ConfidenceSplit confirmed={totals.confirmed} total={totals.total} />
            {categories.map((c) => (
              <div key={c.id}>
                <p className={styles.between}><span>{c.label}</span><b>{formatNumber(totals[c.id])}</b></p>
                <ProgressBar label={c.label} value={totals.total ? (totals[c.id] / totals.total) * 100 : 0} color={c.color} />
              </div>
            ))}
            <Note>
              <b>النقد المطلوب عند التوقيع:</b><br />
              الدفعة المقدمة للإيجار {formatNumber(extra.advance)} + تكاليف العقار {formatNumber(extra.extras)} = <b>{formatSAR(extra.cashAtSigning)}</b>
            </Note>
            <ButtonLink href="/journey/plan">متابعة: خطة التنفيذ</ButtonLink>
            <Button variant="outline" aria-expanded={adding} onClick={() => setAdding(!adding)}>+ إضافة بند مخصص</Button>
            {adding && (
              <form className={styles.form} onSubmit={addItem}>
                <input name="name" required placeholder="اسم البند" aria-label="اسم البند" />
                <input name="amount" type="number" required min={0} step="any" placeholder="المبلغ (ر.س)" aria-label="المبلغ" />
                <select name="category" aria-label="التصنيف">
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
                <Button type="submit">إضافة</Button>
              </form>
            )}
          </Card>
          <Note>الأرقام المؤكدة من متاجر ورسوم رسمية وإعلانات، والتقديرية تتحول لمؤكدة حين تُدخل عروض الأسعار.</Note>
        </aside>
      </div>
    </div>
  );
}
