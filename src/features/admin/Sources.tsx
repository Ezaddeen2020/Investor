import { Card } from "@/components/ui/Card";
import { DemoButton } from "@/components/ui/DemoButton";
import { Badge, CardTitle, Note, Table } from "@/components/ui/Primitives";
import { dataSources, syncLog } from "@/data/admin";
import { PageHead } from "./PageHead";
import styles from "./Admin.module.css";

const rules = [
  { label: "تنبيه عند تغيّر السعر أكثر من", value: "10%" },
  { label: "هامش أمان على التقدير", value: "+5%" },
  { label: "اعتماد السعر تلقائياً", value: "مفعّل" },
  { label: "إخفاء منتج غير متوفر", value: "مفعّل" },
];

export function Sources() {
  return (
    <>
      <PageHead title="مصادر البيانات" subtitle="اربط الأسعار بمصادرها وتابع التحديث التلقائي">
        <DemoButton variant="outline">سجل كامل</DemoButton>
        <DemoButton>+ إضافة مصدر</DemoButton>
      </PageHead>

      <div className={styles.cards3}>
        {dataSources.map((s) => (
          <Card key={s.id} className={styles.stack}>
            <p className={styles.between}><b>{s.name}</b><Badge tone={s.active ? "info" : "danger"}>{s.active ? "يعمل" : "متوقف"}</Badge></p>
            <p className={styles.muted}>{s.description}</p>
            <p className={styles.between}><span>التحديث: {s.frequency}</span><span>آخر مزامنة: <b>{s.lastSync}</b></span></p>
            <p className={styles.between}><span>السجلات المحدّثة</span><b dir="ltr">{s.updated} / {s.total}</b></p>
            <div className={styles.actions}>
              <DemoButton variant="outline">مزامنة الآن</DemoButton>
              <DemoButton variant="soft">الإعدادات</DemoButton>
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.split}>
        <Card>
          <CardTitle title="سجل المزامنة" />
          <Table head={["الوقت", "المصدر", "النتيجة", "الحالة"]}>
            {syncLog.map((row) => (
              <tr key={row.time + row.source}>
                <td>{row.time}</td>
                <td>{row.source}</td>
                <td>{row.result}</td>
                <td><Badge tone={row.status === "نجحت" ? "info" : row.status === "فشلت" ? "danger" : "neutral"}>{row.status}</Badge></td>
              </tr>
            ))}
          </Table>
        </Card>
        <Card className={styles.stack}>
          <CardTitle title="قواعد الأسعار" />
          {rules.map((r) => (
            <p key={r.label} className={styles.between}><span>{r.label}</span><b>{r.value}</b></p>
          ))}
          <Note>الأسعار التي يعدّلها المدير يدوياً لا تُستبدل بالمزامنة التلقائية.</Note>
        </Card>
      </div>
    </>
  );
}
