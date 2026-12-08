"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge, CardTitle, Note, Table } from "@/components/ui/Primitives";
import { formatNumber } from "@/lib/format";
import { defaultStaffRequirements, type StaffRequirement } from "@/lib/staff";
import { useProject } from "@/store/ProjectStore";
import styles from "./Staff.module.css";

const audiences = ["الكل", "السعوديون", "الوافدون", "المنشأة"];

const emptyDraft = (): StaffRequirement => ({
  id: `custom-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`,
  name: "", detail: "", who: "الكل", source: "", url: "", yearly: 0,
});

/** المتطلبات النظامية، ويستطيع المستثمر إضافتها وتعديلها وحذفها */
export function StaffRequirements() {
  const { requirements, setRequirements } = useProject();
  const [draft, setDraft] = useState<StaffRequirement | null>(null);
  const isNew = draft !== null && !requirements.some((r) => r.id === draft.id);
  const removed = defaultStaffRequirements.filter((d) => !requirements.some((r) => r.id === d.id));

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft || !draft.name.trim()) return;
    const clean = { ...draft, name: draft.name.trim(), url: draft.url.startsWith("https://") ? draft.url : "" };
    setRequirements(isNew ? [...requirements, clean] : requirements.map((r) => (r.id === clean.id ? clean : r)));
    setDraft(null);
  };

  const remove = (id: string) => {
    setRequirements(requirements.filter((r) => r.id !== id));
    if (draft?.id === id) setDraft(null);
  };

  const field = (key: keyof StaffRequirement) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setDraft((d) => d && { ...d, [key]: key === "yearly" ? Math.max(0, Number(e.target.value)) : e.target.value });

  return (
    <Card>
      <CardTitle title="المتطلبات الرسمية والقانونية" subtitle="أضف أو عدّل أو احذف ما يناسب مشروعك" />

      <Table head={["المتطلب", "يخص", "الجهة", "تكلفة سنوية مضافة", ""]}>
        {requirements.map((r) => (
          <tr key={r.id}>
            <td><b>{r.name}</b><small>{r.detail}</small></td>
            <td><Badge tone={r.who === "الوافدون" ? "neutral" : "info"}>{r.who}</Badge></td>
            <td>
              {r.url ? <a className={styles.link} href={r.url} target="_blank" rel="noopener noreferrer">{r.source || "رابط"} ↗</a> : r.source || "—"}
            </td>
            <td>{r.yearly ? formatNumber(r.yearly) : "—"}</td>
            <td className={styles.actions}>
              <button type="button" onClick={() => setDraft(r)} aria-label={`تعديل ${r.name}`}>تعديل</button>
              <button type="button" className={styles.delete} onClick={() => remove(r.id)} aria-label={`حذف ${r.name}`}>حذف</button>
            </td>
          </tr>
        ))}
      </Table>
      {requirements.length === 0 && <p>لا توجد متطلبات في القائمة.</p>}

      {draft ? (
        <form className={styles.form} onSubmit={save} aria-label={isNew ? "متطلب جديد" : "تعديل المتطلب"}>
          <label>اسم المتطلب<input name="name" required value={draft.name} onChange={field("name")} /></label>
          <label>يخص
            <select name="who" value={draft.who} onChange={field("who")}>
              {audiences.map((a) => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label className={styles.wide}>الوصف<input name="detail" value={draft.detail} onChange={field("detail")} /></label>
          <label>الجهة<input name="source" value={draft.source} onChange={field("source")} /></label>
          <label>رابط الجهة (يبدأ بـ https)<input name="url" type="url" dir="ltr" value={draft.url} onChange={field("url")} /></label>
          <label>تكلفة سنوية إضافية (ر.س)<input name="yearly" type="number" min={0} value={draft.yearly} onChange={field("yearly")} /></label>
          <div className={styles.buttons}>
            <Button type="submit">{isNew ? "إضافة" : "حفظ التعديل"}</Button>
            <Button variant="soft" onClick={() => setDraft(null)}>إلغاء</Button>
          </div>
        </form>
      ) : (
        <div className={styles.buttons}>
          <Button onClick={() => setDraft(emptyDraft())}>+ إضافة متطلب</Button>
          <Button variant="soft" onClick={() => setRequirements(defaultStaffRequirements)}>استعادة القائمة الأصلية</Button>
        </div>
      )}

      {removed.length > 0 && (
        <Note danger>
          حذفت من قائمتك: {removed.map((r) => r.name).join("، ")}. الحذف هنا <b>لا يُسقط الالتزام النظامي</b>، وتكلفة المحذوف لا تُحسب.
        </Note>
      )}
    </Card>
  );
}
