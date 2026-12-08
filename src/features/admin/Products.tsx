"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { ChoiceGroup, Switch } from "@/components/ui/Controls";
import { DemoButton } from "@/components/ui/DemoButton";
import { Badge, CardTitle, Stat, Table } from "@/components/ui/Primitives";
import { catalog } from "@/data/admin";
import { formatNumber } from "@/lib/format";
import { PageHead } from "./PageHead";
import styles from "./Admin.module.css";

const categories = ["كل الفئات", "ماكينات", "تبريد", "أثاث", "أنظمة"];

export function Products() {
  const [items, setItems] = useState(catalog);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(categories[0]);

  const results = items.filter(
    (p) => (category === categories[0] || p.category === category) && `${p.name} ${p.supplier}`.includes(query.trim()),
  );

  return (
    <>
      <PageHead title="المنتجات والأسعار" subtitle="أدر الكتالوج والأسعار ومصادرها">
        <DemoButton variant="outline">استيراد CSV</DemoButton>
        <DemoButton>+ منتج جديد</DemoButton>
      </PageHead>

      <div className={styles.cards4}>
        <Stat label="إجمالي المنتجات" value="312" hint="12 مضافة هذا الشهر" hintColor="var(--blue)" />
        <Stat label="أسعار تلقائية" value="78%" hint="الباقي يدوي" hintColor="var(--blue)" />
        <Stat label="تغيّر أكثر من 10%" value="14" hint="تحتاج مراجعة" hintColor="var(--danger)" />
        <Stat label="منتجات متوقفة" value="9" hint="بانتظار التوريد" hintColor="var(--danger)" />
      </div>

      <div className={styles.filters}>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث باسم المنتج أو المورد..." aria-label="ابحث باسم المنتج أو المورد" />
        <ChoiceGroup label="الفئة" hideLabel value={category} onChange={setCategory} options={categories.map((v) => ({ value: v, label: v }))} />
      </div>

      <Card>
        <CardTitle title="كتالوج المعدات والأثاث" />
        <Table head={["المنتج", "الفئة", "المورد", "السعر (ر.س)", "آخر تغيّر", "المصدر", "ظاهر", ""]}>
          {results.map((p) => (
            <tr key={p.id}>
              <td><b>{p.name}</b></td>
              <td>{p.category}</td>
              <td>{p.supplier}</td>
              <td><b>{formatNumber(p.price)}</b></td>
              <td className={styles.change}>{p.previousPrice ? `▼ كان ${formatNumber(p.previousPrice)}` : "—"}</td>
              <td><Badge tone={p.source === "تلقائي" ? "info" : "neutral"}>{p.source}</Badge></td>
              <td>
                <Switch label={`إظهار ${p.name}`} checked={p.visible} onChange={(visible) => setItems(items.map((x) => (x.id === p.id ? { ...x, visible } : x)))} />
              </td>
              <td><DemoButton variant="soft">تعديل</DemoButton></td>
            </tr>
          ))}
        </Table>
        {results.length === 0 && <p>لا توجد نتائج.</p>}
      </Card>
      <p className={styles.between}><span>عرض {results.length} من 312 منتجاً</span><span>1 · 2 · 3 · ... · 39</span></p>
    </>
  );
}
