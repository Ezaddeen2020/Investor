import { Card } from "@/components/ui/Card";
import { DemoButton } from "@/components/ui/DemoButton";
import { Badge, CardTitle, Note, Stat, Table } from "@/components/ui/Primitives";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { recentProjects } from "@/data/admin";
import { formatSAR } from "@/lib/format";
import { PageHead } from "./PageHead";
import styles from "./Admin.module.css";

const popular = [
  { label: "قهوة مختصة", value: 46, color: "var(--navy)" },
  { label: "مقهى عام", value: 31, color: "var(--blue)" },
  { label: "مطعم وجبات سريعة", value: 23, color: "var(--gold)" },
];

// من الأقدم (قبل 30 يوماً) إلى اليوم
const daily = [25, 32, 30, 43, 41, 55, 52, 67, 63, 78, 76, 90];

export function Overview() {
  const points = daily.map((v, i) => `${(i / (daily.length - 1)) * 400},${110 - v}`).join(" ");
  return (
    <>
      <PageHead title="نظرة عامة" subtitle="أهلاً بك، إليك ملخص المنصة هذا الشهر">
        <DemoButton variant="outline">تصدير التقرير</DemoButton>
        <DemoButton>+ إضافة مشروع جديد</DemoButton>
      </PageHead>

      <div className={styles.cards4}>
        <Stat label="المستخدمون الجدد (30 يوماً)" value="1,284" hint="▲ 18% عن الشهر السابق" hintColor="var(--blue)" />
        <Stat label="مشاريع بدأت" value="842" hint="▲ 11%" hintColor="var(--blue)" />
        <Stat label="مشاريع اكتملت" value="516" hint="نسبة الإكمال 61%" hintColor="var(--blue)" />
        <Stat label="متوسط تكلفة المقهى" value="196,500 ر.س" hint="▼ 3% (أسعار المعدات)" hintColor="var(--danger)" />
      </div>

      <div className={styles.split}>
        <Card>
          <CardTitle title="المشاريع الجديدة يومياً" />
          <svg viewBox="0 0 400 110" className={styles.chart} role="img" aria-label="المشاريع الجديدة في ارتفاع خلال آخر 30 يوماً">
            <polygon points={`0,110 ${points} 400,110`} fill="var(--tint)" />
            <polyline points={points} fill="none" stroke="var(--blue)" strokeWidth="2.5" />
          </svg>
          {/* المحور من اليسار (الأقدم) إلى اليمين (اليوم) */}
          <p className={styles.axis}><span>اليوم</span><span>قبل 30 يوماً</span></p>
        </Card>
        <Card className={styles.stack}>
          <CardTitle title="الأكثر طلباً" />
          {popular.map((p) => (
            <div key={p.label}>
              <p className={styles.between}><span>{p.label}</span><b>{p.value}%</b></p>
              <ProgressBar label={p.label} value={p.value} color={p.color} />
            </div>
          ))}
        </Card>
      </div>

      <div className={styles.split}>
        <Card>
          <CardTitle title="أحدث المشاريع" />
          <Table head={["المشروع", "المستثمر", "التكلفة", "الحالة"]}>
            {recentProjects.map((p) => (
              <tr key={p.name}>
                <td><b>{p.name}</b></td>
                <td>{p.investor}</td>
                <td>{formatSAR(p.cost)}</td>
                <td><Badge tone={p.done ? "info" : "neutral"}>{p.done ? "اكتمل" : "قيد الإعداد"}</Badge></td>
              </tr>
            ))}
          </Table>
        </Card>
        <Card className={styles.stack}>
          <CardTitle title="تنبيهات تحتاج مراجعة" />
          <Note danger><b>فشل مزامنة:</b> مصدر إيجارات تبوك لم يتحدث منذ 3 أيام.</Note>
          <Note><b>تغيّر سعر:</b> 14 منتجاً تغيّر سعرها أكثر من 10%.</Note>
          <Note><b>طلب جديد:</b> مورد يطلب الانضمام للمنصة.</Note>
        </Card>
      </div>
    </>
  );
}
