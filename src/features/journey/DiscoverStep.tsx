"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/Controls";
import { Icon, type IconName } from "@/components/ui/Icon";
import { CardTitle, Note, Table } from "@/components/ui/Primitives";
import { activities } from "@/data/activities";
import { formatNumber } from "@/lib/format";
import { useProject } from "@/store/ProjectStore";
import type { Activity } from "@/types";
import { JourneyShell } from "./JourneyShell";
import styles from "./steps.module.css";

const icons: Record<Activity["id"], IconName> = { cafe: "cup", specialty: "dripper", qsr: "burger" };

const compareRows: { label: string; key: keyof Activity }[] = [
  { label: "رأس المال التقديري", key: "capital" },
  { label: "المساحة المناسبة", key: "area" },
  { label: "عدد العاملين", key: "staff" },
  { label: "فترة الاسترداد", key: "payback" },
  { label: "التعقيد التشغيلي", key: "complexity" },
  { label: "أبرز الاشتراطات", key: "requirements" },
  { label: "الجمهور الأنسب", key: "audience" },
];

export function DiscoverStep() {
  const { activity, setActivityId, city, setCity, budget, setBudget, experience, setExperience } = useProject();

  const profile = (
    <Card className={styles.stack}>
      <CardTitle title="ملف المستثمر" subtitle="3 أسئلة تساعدنا نخصّص لك المسار" />
      <ChoiceGroup label="المدينة" value={city} onChange={setCity} options={["تبوك", "الرياض", "جدة"].map((v) => ({ value: v, label: v }))} />
      <label className={styles.range}>
        <span>الميزانية التقريبية</span>
        <strong>{formatNumber(budget)} ر.س</strong>
        <input type="range" min={100_000} max={700_000} step={10_000} value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
      </label>
      <ChoiceGroup label="خبرتك" value={experience} onChange={setExperience} options={["مبتدئ", "لدي تجربة", "خبير"].map((v) => ({ value: v, label: v }))} />
      <Note><b>المستشار:</b> بميزانيتك ومدينتك أرشّح لك Specialty Coffee، لأن رأس المال يناسبه وتنافسه أقل.</Note>
      <ButtonLink href="/journey/requirements">التالي: فهم المتطلبات</ButtonLink>
    </Card>
  );

  return (
    <JourneyShell step={1} title="اكتشف فكرة نشاطك" subtitle="افهم الفرق بين الأنشطة قبل أن تختار" aside={profile}>
      <div className={styles.cards3}>
        {activities.map((item) => {
          const selected = item.id === activity.id;
          return (
            <Card key={item.id} className={`${styles.activity} ${selected ? styles.selected : ""}`}>
              <div className={styles.art} aria-hidden="true">
                {item.id === "specialty" && <em>مرشّح لك</em>}
                <Icon name={icons[item.id]} size={52} />
              </div>
              <h2>{item.name}</h2>
              <small>{item.nameAr}</small>
              <strong>{item.capital} <small>ر.س</small></strong>
              <small>{item.area} · {item.staff} عاملين</small>
              <Button variant={selected ? "primary" : "outline"} aria-pressed={selected} onClick={() => setActivityId(item.id)}>
                {selected ? "✓ النشاط المختار" : "اختر هذا النشاط"}
              </Button>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardTitle title="قارن بين الأنشطة" subtitle="أرقام تقديرية للسوق السعودي، وتُخصَّص لك في الخطوات التالية" />
        <Table head={["", ...activities.map((a) => a.name)]}>
          {compareRows.map((row) => (
            <tr key={row.key}>
              <th scope="row">{row.label}</th>
              {activities.map((a) => (
                <td key={a.id} className={a.id === activity.id ? styles.highlight : undefined}>{a[row.key]}</td>
              ))}
            </tr>
          ))}
        </Table>
      </Card>
    </JourneyShell>
  );
}
