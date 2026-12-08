"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Note } from "@/components/ui/Primitives";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { requirementsOf } from "@/data/projects";
import { sum } from "@/lib/calc";
import { formatNumber, formatSAR } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import { JourneyShell } from "./JourneyShell";
import { PriceResults } from "./PriceResults";
import styles from "./Requirements.module.css";

const riyals = (value: number) => formatNumber(Math.round(value));

export function RequirementsStep() {
  const { project, cart, required, budget, totals } = useProject();
  const sections = project.sections;
  const allRequirements = requirementsOf(project);
  const [sectionId, setSectionId] = useState(sections[0].id);
  // لا بحث حتى يضغط المستخدم على منتج
  const [productId, setProductId] = useState<string | null>(null);

  const section = sections.find((s) => s.id === sectionId) ?? sections[0];
  const product = allRequirements.find((r) => r.id === productId);

  const costOf = (id: string) => sum(cart[id] ?? [], (l) => l.item.price * l.quantity);
  const countOf = (id: string) => sum(cart[id] ?? [], (l) => l.quantity);
  const summary = sections.map((s) => ({
    ...s,
    chosen: s.requirements.filter((r) => countOf(r.id) > 0).length,
    total: sum(s.requirements, (r) => costOf(r.id)),
  }));
  const covered = sum(summary, (s) => s.chosen);

  const openSection = (id: string) => {
    setSectionId(id);
    setProductId(null);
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
        <b>تنبيه:</b> الأسعار تقديرية أو تجريبية وقد تختلف عن أسعار المتاجر.
        <br />
        الإجمالي = سعر المنتج × الكمية المطلوبة.
      </Note>
      <ButtonLink href="/journey/staff">التالي: الموظفون</ButtonLink>
    </Card>
  );

  return (
    <JourneyShell step={2} title="فهم متطلبات المشروع" subtitle={`مشروع ${project.name}: اختر القسم، ثم المتطلب الذي يحتاجه مشروعك، ثم المنتجات وعددها.`} aside={aside}>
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
          <small>انقر على متطلب لعرض أسعاره</small>
        </header>
        <ol>
          {section.requirements.map((r, index) => (
            <li key={r.id}>
              <button type="button" className={styles.requirement} aria-pressed={r.id === productId} onClick={() => setProductId(r.id)}>
                <i>{index + 1}</i>
                <span>
                  <b>{r.name}</b>
                  <small>المطلوب: {required[r.id]} · المختار: {countOf(r.id)}</small>
                </span>
                <strong>{countOf(r.id) ? formatSAR(Math.round(costOf(r.id))) : "—"}</strong>
              </button>
            </li>
          ))}
        </ol>
      </Card>

      {product ? (
        <PriceResults key={product.id} product={product} />
      ) : (
        <Note>اضغط على أحد المتطلبات أعلاه لعرض أسعاره من المتاجر.</Note>
      )}
    </JourneyShell>
  );
}
