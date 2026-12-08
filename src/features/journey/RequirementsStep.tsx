"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Note } from "@/components/ui/Primitives";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { allRequirements, sections } from "@/data/requirements";
import { sum } from "@/lib/calc";
import { formatNumber, formatSAR } from "@/lib/format";
import { allowedStoreNames } from "@/lib/stores";
import { useProject } from "@/store/ProjectStore";
import { JourneyShell } from "./JourneyShell";
import { useProductSearch } from "./useProductSearch";
import styles from "./Requirements.module.css";

const price = (value: number) =>
  value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const riyals = (value: number) => formatNumber(Math.round(value));

const sorts = [
  { value: "best", label: "الأنسب" },
  { value: "cheap", label: "الأرخص أولاً" },
  { value: "expensive", label: "الأغلى أولاً" },
];

export function RequirementsStep() {
  const { selections, quantities, select, unselect, setQuantity, budget, totals } = useProject();
  const [sectionId, setSectionId] = useState(sections[0].id);
  const [requirementId, setRequirementId] = useState(sections[0].requirements[0].id);
  const [draft, setDraft] = useState("");
  const [text, setText] = useState("");
  const [store, setStore] = useState("الكل");
  const [sort, setSort] = useState("best");
  const { loading, data, retry } = useProductSearch(requirementId, text);

  const section = sections.find((s) => s.id === sectionId)!;
  const requirement = allRequirements.find((r) => r.id === requirementId)!;
  const quantity = quantities[requirement.id];

  const costOf = (id: string) => (selections[id] ? selections[id].price * quantities[id] : 0);
  const summary = sections.map((s) => ({
    ...s,
    chosen: s.requirements.filter((r) => selections[r.id]).length,
    total: sum(s.requirements, (r) => costOf(r.id)),
  }));
  const covered = sum(summary, (s) => s.chosen);

  const found = data?.products ?? [];
  const stores = ["الكل", ...[...new Set(found.map((p) => p.store))].slice(0, 8)];
  const results = found
    .filter((p) => store === "الكل" || p.store === store)
    .sort((a, b) => (sort === "cheap" ? a.price - b.price : sort === "expensive" ? b.price - a.price : 0));

  const openRequirement = (id: string) => {
    setRequirementId(id);
    setDraft("");
    setText("");
    setStore("الكل");
  };

  const openSection = (id: string) => {
    setSectionId(id);
    openRequirement(sections.find((s) => s.id === id)!.requirements[0].id);
  };

  const search = (event: React.FormEvent) => {
    event.preventDefault();
    setText(draft.trim());
    setStore("الكل");
  };

  const percent = Math.round((totals.equipment / budget) * 100);

  const aside = (
    <Card className={styles.panel}>
      <div className={styles.totalBox}>
        <span>التكلفة التراكمية</span>
        <strong>{riyals(totals.equipment)} <small>ر.س</small></strong>
        <p><em>المعدات والأثاث</em><span>{percent}% من الميزانية</span></p>
        <ProgressBar label="من الميزانية" value={percent} color="var(--gold-light)" />
      </div>

      <h2>ملخص الأقسام</h2>
      <ul className={styles.summary}>
        {summary.map((s) => (
          <li key={s.id}>
            <span><b>{s.name}</b><small>{s.chosen} من {s.requirements.length} متطلبات</small></span>
            <b>{riyals(s.total)}</b>
          </li>
        ))}
      </ul>

      <div className={styles.coverage}>
        <p><b>تغطية متطلبات النشاط</b><b>{covered} من {allRequirements.length}</b></p>
        <ProgressBar label="تغطية المتطلبات" value={(covered / allRequirements.length) * 100} color="var(--navy)" />
      </div>

      <p className={styles.grand}><b>إجمالي المعدات والأثاث</b><b>{formatSAR(Math.round(totals.equipment))}</b></p>
      <Note>
        <b>تنبيه:</b> {data && !data.demo ? "الأسعار من المتاجر وقد تتغير." : "الأسعار تجريبية من المتاجر وقد تتغير."}
        <br />
        الإجمالي = سعر المنتج × الكمية المطلوبة.
      </Note>
      <ButtonLink href="/journey/properties">التالي: استكشاف العقارات</ButtonLink>
    </Card>
  );

  return (
    <JourneyShell step={2} title="فهم متطلبات المشروع" subtitle="اختر القسم، ثم المتطلب الذي يحتاجه مشروعك، ثم المنتج المناسب من المتاجر." aside={aside}>
      <div className={styles.sections}>
        {summary.map((s) => (
          <button key={s.id} type="button" className={styles.section} aria-pressed={s.id === sectionId} onClick={() => openSection(s.id)}>
            <b>{s.name}</b>
            <span>{s.chosen} من {s.requirements.length} متطلبات مختارة</span>
            <strong>{formatSAR(Math.round(s.total))}</strong>
          </button>
        ))}
      </div>

      <Card className={styles.requirements}>
        <header>
          <h2>المتطلبات في «{section.name}»</h2>
          <small>انقر على متطلب لعرض المنتجات المتاحة له</small>
        </header>
        <ol>
          {section.requirements.map((r, index) => (
            <li key={r.id}>
              <button type="button" className={styles.requirement} aria-pressed={r.id === requirementId} onClick={() => openRequirement(r.id)}>
                <i>{index + 1}</i>
                <span>
                  <b>{r.name}</b>
                  <small>المطلوب: {quantities[r.id]} · {selections[r.id] ? "تم الاختيار" : "لم يتم الاختيار"}</small>
                </span>
                <strong>{selections[r.id] ? formatSAR(Math.round(costOf(r.id))) : "—"}</strong>
              </button>
            </li>
          ))}
        </ol>
      </Card>

      <form className={styles.searchRow} onSubmit={search} role="search">
        <label className={styles.searchBox}>
          <Icon name="search" />
          <input type="search" value={draft} maxLength={80} onChange={(e) => setDraft(e.target.value)} placeholder={requirement.name} aria-label="ابحث عن منتج ثم اضغط Enter" />
        </label>
        <select className={styles.quantity} value={quantity} onChange={(e) => setQuantity(requirement.id, Number(e.target.value))} aria-label={`الكمية المطلوبة من ${requirement.name}`}>
          {Array.from({ length: Math.max(50, quantity) }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>المطلوب: {n}</option>
          ))}
        </select>
      </form>

      <Card className={styles.storeBar}>
        <p role="status">
          <i aria-hidden="true" />
          <b>نتائج المتاجر</b>
          <span>
            {loading ? "جارٍ البحث..." : `${results.length} منتجاً · السعودية · ${data?.demo ? "أسعار تجريبية" : "Google Shopping"}`}
          </span>
        </p>
        {stores.length > 2 && (
          <div className={styles.pills} role="group" aria-label="المتجر">
            <span>المتجر:</span>
            {stores.map((name) => (
              <button key={name} type="button" aria-pressed={store === name} onClick={() => setStore(name)}>{name}</button>
            ))}
          </div>
        )}
      </Card>

      <div className={styles.sort} role="group" aria-label="الترتيب">
        <span>الترتيب:</span>
        {sorts.map((option) => (
          <button key={option.value} type="button" aria-pressed={sort === option.value} onClick={() => setSort(option.value)}>{option.label}</button>
        ))}
      </div>

      {data?.error && (
        <Note danger>
          {data.error} <button type="button" className={styles.retry} onClick={retry}>إعادة المحاولة</button>
        </Note>
      )}
      {data && !data.error && results.length === 0 && <Note>لا توجد نتائج لهذا البحث من المتاجر المعتمدة: {allowedStoreNames}.</Note>}

      <div className={styles.products} aria-busy={loading}>
        {loading && [1, 2, 3].map((n) => <div key={n} className={styles.skeleton} aria-hidden="true" />)}
        {results.map((p) => {
          const chosen = selections[requirement.id]?.id === p.id;
          const onSale = p.sale || (p.oldPrice ?? 0) > p.price;
          return (
            <article key={p.id} className={`${styles.product} ${chosen ? styles.chosen : ""}`}>
              <div className={styles.image}>
                {onSale && <span className={styles.sale}>SALE</span>}
                {p.image ? (
                  // صور من نطاقات خارجية متغيرة، لذلك لا نستخدم next/image
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt="" loading="lazy" referrerPolicy="no-referrer" />
                ) : (
                  <Icon name="box" size={56} />
                )}
              </div>
              <div className={styles.body}>
                <h3 title={p.name}>
                  {p.link ? <a href={p.link} target="_blank" rel="noopener noreferrer">{p.name}</a> : p.name}
                </h3>
                <p className={`${styles.price} ${onSale ? styles.onSale : ""}`}>
                  SAR {price(p.price)}
                  {(p.oldPrice ?? 0) > p.price && <s>SAR {price(p.oldPrice!)}</s>}
                </p>
                <p className={styles.meta}>
                  <span><i aria-hidden="true" />{p.store}</span>
                  <b>الإجمالي {riyals(p.price * quantity)}</b>
                </p>
                <Button
                  variant={chosen ? "primary" : "outline"}
                  aria-pressed={chosen}
                  onClick={() =>
                    chosen
                      ? unselect(requirement.id)
                      : select(requirement.id, { ...p, demo: data!.demo, fetchedAt: data!.fetchedAt })
                  }
                >
                  {chosen ? "✓ مختار · إزالة" : "اختر هذا المنتج"}
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </JourneyShell>
  );
}
