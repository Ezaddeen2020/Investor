import { Card } from "@/components/ui/Card";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./Section.module.css";

const features: { icon: IconName; title: string; description: string }[] = [
  { icon: "file", title: "ملف مشروع حيّ", description: "كل قراراتك وخطتك محفوظة، وتكمل من حيث توقفت من أي جهاز." },
  { icon: "bell", title: "تنبيهات ذكية", description: "انخفاض سعر معدة اخترتها، أو إعلان محل جديد في حيك المفضل، أو تغيّر رسم حكومي." },
  { icon: "chart", title: "قارن خططك", description: "ابنِ أكثر من خطة بحيّين أو نشاطين وقارن التكلفة والجاهزية." },
  { icon: "truck", title: "عروض أسعار من موردين", description: "حوّل قائمة معداتك إلى طلب عروض أسعار بضغطة واحدة." },
  { icon: "report", title: "تقرير موثّق", description: "PDF برمز تحقق يثبت أن الأرقام من المنصة، لتشاركه مع شريك أو بنك." },
  { icon: "users", title: "شاركه مع شريكك", description: "ادعُ شريكاً أو مستشاراً للاطلاع والتعليق على كل خطوة." },
];

export function Features() {
  return (
    <section className={`container ${styles.section}`}>
      <SectionHeading title="لماذا يعود المستثمر إلى مستثمر؟" subtitle="لأن مشروعك لا ينتهي بآخر صفحة، بل يبقى ملفاً حياً يتحدّث" />
      <ul className={styles.features}>
        {features.map((feature) => (
          <li key={feature.title} className="reveal reveal-right">
            <Card className={styles.feature}>
              <span className={styles.icon}>
                <Icon name={feature.icon} />
              </span>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
