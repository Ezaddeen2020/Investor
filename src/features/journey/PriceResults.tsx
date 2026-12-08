"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Badge, Note } from "@/components/ui/Primitives";
import type { Requirement } from "@/data/projects";
import { formatNumber } from "@/lib/format";
import type { PriceItem } from "@/lib/prices/types";
import { useProject } from "@/store/ProjectStore";
import { usePrices } from "./usePrices";
import styles from "./Requirements.module.css";

const PLACEHOLDER = "/product-placeholder.svg";

const price = (value: number) =>
  value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const date = (iso: string) =>
  new Date(iso).toLocaleString("ar-SA-u-ca-gregory-nu-latn", { dateStyle: "medium", timeStyle: "short" });

const sorts = [
  { value: "best", label: "الأنسب" },
  { value: "cheap", label: "الأرخص أولاً" },
  { value: "expensive", label: "الأغلى أولاً" },
];

/** أسعار منتج واحد. يُعاد إنشاؤه عند تغيير المنتج (key) فتبدأ الفلاتر من جديد. */
export function PriceResults({ product }: { product: Requirement }) {
  const { cart, required, setItemQuantity, setRequired } = useProject();
  const { loading, data, retry } = usePrices(product.id);
  const [filter, setFilter] = useState("");
  const [store, setStore] = useState("الكل");
  const [sort, setSort] = useState("best");

  const needed = required[product.id];
  const lines = cart[product.id] ?? [];
  const chosenCount = lines.reduce((total, line) => total + line.quantity, 0);
  const items = data?.items ?? [];
  const stores = ["الكل", ...new Set(items.map((item) => item.store))];
  const results = items
    .filter((item) => store === "الكل" || item.store === store)
    .filter((item) => item.title.toLowerCase().includes(filter.trim().toLowerCase()))
    .sort((a, b) => (sort === "cheap" ? a.price - b.price : sort === "expensive" ? b.price - a.price : 0));

  const countOf = (item: PriceItem) => lines.find((l) => l.item.id === item.id)?.quantity ?? 0;
  /** عدد أول إضافة: ما ينقص عن المطلوب، وعلى الأقل 1 */
  const firstQuantity = () => {
    const picked = lines.filter((l) => !l.item.id.startsWith("estimate-")).reduce((t, l) => t + l.quantity, 0);
    return Math.max(1, needed - picked);
  };
  const setCount = (item: PriceItem, count: number) =>
    setItemQuantity(
      product.id,
      { id: item.id, name: item.title, store: item.store, price: item.price, link: item.link, demo: data!.demo, fetchedAt: data!.fetchedAt ?? "" },
      count,
    );

  return (
    <>
      <div className={styles.searchRow}>
        <label className={styles.searchBox}>
          <Icon name="search" />
          <input type="search" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={`تصفية نتائج ${product.name}`} aria-label="تصفية النتائج الظاهرة" />
        </label>
        <select className={styles.quantity} value={needed} onChange={(e) => setRequired(product.id, Number(e.target.value))} aria-label={`الكمية المطلوبة من ${product.name}`}>
          {Array.from({ length: Math.max(50, needed) }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>المطلوب: {n}</option>
          ))}
        </select>
      </div>

      {lines.length > 0 && (
        <Card className={styles.chosenList}>
          <b>في سلتك من {product.name}</b>
          <ul>
            {lines.map((line) => (
              <li key={line.item.id}>
                <span>{line.item.name}<small>{line.item.store}</small></span>
                <b>{line.quantity} × {formatNumber(line.item.price)}</b>
                <button type="button" aria-label={`إزالة ${line.item.name}`} onClick={() => setItemQuantity(product.id, line.item, 0)}>×</button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card className={styles.storeBar}>
        <p role="status">
          <i aria-hidden="true" />
          <b>أسعار {product.name}</b>
          <span>
            {loading ? "جارٍ التحميل..." : `${results.length} منتجاً · السعودية`}
            {data?.fetchedAt && ` · آخر تحديث: ${date(data.fetchedAt)}`}
          </span>
          <span>المختار: {chosenCount} من {needed}</span>
          {data?.demo && <Badge tone="danger">بيانات تجريبية</Badge>}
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

      {items.length > 1 && (
        <div className={styles.sort} role="group" aria-label="الترتيب">
          <span>الترتيب:</span>
          {sorts.map((option) => (
            <button key={option.value} type="button" aria-pressed={sort === option.value} onClick={() => setSort(option.value)}>{option.label}</button>
          ))}
        </div>
      )}

      {data?.error && (
        <Note danger>
          {data.error} <button type="button" className={styles.retry} onClick={retry}>إعادة المحاولة</button>
        </Note>
      )}
      {data?.limitReached && (
        <Note danger>
          وصلنا حد البحث لهذا الشهر.{" "}
          {data.fetchedAt ? `هذه آخر أسعار محفوظة بتاريخ ${date(data.fetchedAt)}.` : "لا توجد أسعار محفوظة لهذا المنتج."}
        </Note>
      )}
      {data?.limitReached && !data.fetchedAt && (
        <a className={styles.google} href={data.googleUrl} target="_blank" rel="noopener noreferrer">
          ابحث في Google Shopping ↗
        </a>
      )}
      {data && !data.error && !data.limitReached && results.length === 0 && <Note>لا توجد نتائج.</Note>}

      <div className={styles.products} aria-busy={loading}>
        {loading && [1, 2, 3].map((n) => <div key={n} className={styles.skeleton} aria-hidden="true" />)}
        {results.map((item) => {
          const count = countOf(item);
          const chosen = count > 0;
          const onSale = (item.oldPrice ?? 0) > item.price;
          return (
            <article key={item.id} className={`${styles.product} ${chosen ? styles.chosen : ""}`}>
              <ProductLink item={item} className={styles.image}>
                {onSale && <span className={styles.sale}>SALE</span>}
                {/* الصورة تُعرض من رابطها مباشرة دون تنزيلها أو حفظها، لذلك لا نستخدم next/image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl ?? PLACEHOLDER}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith(PLACEHOLDER)) e.currentTarget.src = PLACEHOLDER;
                  }}
                />
              </ProductLink>
              <div className={styles.body}>
                <h3 title={item.title}>
                  <ProductLink item={item}>{item.title}</ProductLink>
                </h3>
                <p className={`${styles.price} ${onSale ? styles.onSale : ""}`}>
                  SAR {price(item.price)}
                  {onSale && <s>SAR {price(item.oldPrice!)}</s>}
                </p>
                <p className={styles.meta}>
                  <span><i aria-hidden="true" />{item.store}</span>
                  <b>الإجمالي {formatNumber(Math.round(item.price * (count || 1)))}</b>
                </p>
                {chosen ? (
                  <div className={styles.counter} role="group" aria-label={`عدد ${item.title}`}>
                    <button type="button" aria-label="إنقاص" onClick={() => setCount(item, count - 1)}>−</button>
                    <input type="number" min={0} max={999} value={count} aria-label="العدد" onChange={(e) => setCount(item, Number(e.target.value))} />
                    <button type="button" aria-label="زيادة" onClick={() => setCount(item, count + 1)}>+</button>
                  </div>
                ) : (
                  <Button variant="outline" onClick={() => setCount(item, firstQuantity())}>أضف المنتج</Button>
                )}
                {chosen && (
                  <button type="button" className={styles.remove} onClick={() => setCount(item, 0)}>إزالة</button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

function ProductLink({ item, className, children }: { item: PriceItem; className?: string; children: React.ReactNode }) {
  if (!item.link) return <div className={className}>{children}</div>;
  return (
    <a className={className} href={item.link} target="_blank" rel="noopener noreferrer" aria-label={`فتح ${item.title} في تبويب جديد`}>
      {children}
    </a>
  );
}
