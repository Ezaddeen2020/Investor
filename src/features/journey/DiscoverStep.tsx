"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/Controls";
import { Icon } from "@/components/ui/Icon";
import { Badge, CardTitle, Note, Table } from "@/components/ui/Primitives";
import { governmentFees, sum } from "@/lib/calc";
import { formatNumber, formatSAR } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import type { BusinessSetup } from "@/types";
import { CostPanel, NextActions, Rows } from "./CostPanel";
import { JourneyShell } from "./JourneyShell";
import styles from "./steps.module.css";

export function DiscoverStep() {
  const {
    project, city, budget, setBudget, experience, setExperience,
    setup, setSetup, property,
  } = useProject();

  const fees = governmentFees(setup, property.area);
  const total = sum(fees, (f) => f.amount);
  const count = fees.filter((f) => f.amount > 0).length;
  const amountOf = (...ids: string[]) => sum(fees.filter((f) => ids.includes(f.id)), (f) => f.amount);
  const set = <K extends keyof BusinessSetup>(key: K) => (value: BusinessSetup[K]) => setSetup({ ...setup, [key]: value });
  const entityName = setup.entity === "company" ? "شركة" : "مؤسسة فردية";

  const aside = (
    <CostPanel title="إجمالي الرسوم الحكومية" amount={total} hint={`${count} إجراءات · ${entityName}`}>
      <Rows items={[
        { label: "وزارة التجارة", value: amountOf("name", "cr", "contract") },
        { label: "الغرفة التجارية", value: amountOf("chamber") },
        { label: "أمانة تبوك (بلدية ولوحات)", value: amountOf("municipal", "sign") },
        { label: "الدفاع المدني", value: amountOf("civil") },
        { label: "الصحة والتصاريح الأخرى", value: amountOf("health", "permits") },
      ]} />
      <p className={styles.muted}>المدة المتوقعة: <b>7 – 10 أيام عمل</b> · {count} إجراءات مطلوبة</p>
      <NextActions next="/journey/requirements" label="التالي: متطلبات المشروع" cart="عرض سلة التكاليف" />
    </CostPanel>
  );

  return (
    <JourneyShell step={1} title="اكتشاف النشاط والتأسيس" subtitle="تعرّف على مشروعك المختار وإجراءاته الحكومية ورسومها" aside={aside}>
      <Card className={styles.between}>
        <div className={styles.row}>
          <Icon name={project.icon} size={44} />
          <div>
            <small className={styles.muted}>مشروعك المختار</small>
            <h2>{project.name}</h2>
            <p className={styles.muted}>{project.description}</p>
          </div>
        </div>
        <Link href="/my-project" className={styles.link}>تغيير المشروع</Link>
      </Card>

      <Card className={styles.stack}>
        <CardTitle title="ملف المستثمر" subtitle="3 أسئلة تساعدنا نخصّص لك المسار" />
        <div>
          <p className={styles.muted}>المدينة</p>
          <p className={styles.big}>{city}</p>
          <small className={styles.muted}>المنصة متاحة حالياً في تبوك فقط.</small>
        </div>
        <label className={styles.range}>
          <span>الميزانية التقريبية</span>
          <strong>{formatNumber(budget)} ر.س</strong>
          <input type="range" min={100_000} max={700_000} step={10_000} value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
        </label>
        <ChoiceGroup label="خبرتك" value={experience} onChange={setExperience} options={["مبتدئ", "لدي تجربة", "خبير"].map((v) => ({ value: v, label: v }))} />
      </Card>

      <Card className={styles.stack}>
        <CardTitle title="التأسيس الحكومي والقانوني" subtitle="غيّر بيانات منشأتك وشاهد كل رسم يُحسب أمامك" />
        <div className={styles.cards2}>
          <ChoiceGroup label="نوع المنشأة" value={setup.entity} onChange={set("entity")} options={[{ value: "individual", label: "مؤسسة فردية" }, { value: "company", label: "شركة" }]} />
          <ChoiceGroup label="اشتراك الغرفة التجارية" value={setup.chamber} onChange={set("chamber")} options={[{ value: true, label: "مطلوب" }, { value: false, label: "غير مطلوب" }]} />
          <div role="group" aria-label="تصاريح إضافية">
            <p className={styles.muted}>تصاريح إضافية يفرضها النشاط</p>
            <div className={styles.row}>
              <label><input type="checkbox" checked={setup.outdoorSeating} onChange={(e) => set("outdoorSeating")(e.target.checked)} /> جلسات خارجية +800</label>
              <label><input type="checkbox" checked={setup.delivery} onChange={(e) => set("delivery")(e.target.checked)} /> توصيل طلبات +300</label>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <CardTitle title="الرسوم المحسوبة لمنشأتك" subtitle="الرسوم من جداول الجهات المعلنة · أرقام تقديرية" />
        <Table head={["الإجراء والجهة", "طريقة الحساب", "الرسوم (ر.س)", "المدة"]}>
          {fees.map((fee) => (
            <tr key={fee.id} className={fee.amount ? undefined : styles.dimmed}>
              <td><b>{fee.name}</b><small>{fee.authority}</small></td>
              <td>{fee.method}</td>
              <td><b>{formatNumber(fee.amount)}</b></td>
              <td><Badge tone={fee.amount ? "info" : "neutral"}>{fee.duration}</Badge></td>
            </tr>
          ))}
          <tr>
            <td colSpan={2}><b>إجمالي الرسوم الحكومية</b></td>
            <td colSpan={2} className={styles.big}>{formatSAR(total)}</td>
          </tr>
        </Table>
      </Card>
      <Note>
        الشهادات الصحية تعتمد على فريق العمل في{" "}
        <Link href="/journey/staff" className={styles.link}>صفحة الموظفين</Link>.
        <br />
        رخصة البلدية ورسوم اللوحة تعتمدان على مساحة المحل واللوحة، وتحددهما في{" "}
        <Link href="/journey/properties" className={styles.link}>استكشاف العقارات</Link>.
      </Note>
      <Note><b>تنبيه:</b> المنصة إرشادية ولا تُصدر التراخيص. تُنفَّذ الإجراءات في بوابات الجهات الرسمية. الرسوم قابلة للتغيير بقرار الجهة.</Note>
    </JourneyShell>
  );
}
