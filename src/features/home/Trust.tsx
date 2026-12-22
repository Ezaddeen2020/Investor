import { Card } from "@/components/ui/Card";
import styles from "./Trust.module.css";

const placeholders = ["[شعار الجهة المعتمِدة]", "[رقم ترخيص المنصة]", "[شهادة أمن المعلومات]"];

export function Trust() {
  return (
    <section className="container">
      <Card className={`${styles.trust} reveal`}>
        <div>
          <h2>منصة موثوقة ومعتمدة</h2>
          <p>
            أرقامنا من مصادر معلنة نعرضها لك: متاجر الموردين، وجداول رسوم الجهات الرسمية، وإعلانات
            العقارات. وكل رقم يُظهر مصدره وتاريخ تحديثه.
          </p>
        </div>
        {placeholders.map((text) => (
          <span key={text} className={styles.placeholder}>
            {text}
          </span>
        ))}
      </Card>
    </section>
  );
}
