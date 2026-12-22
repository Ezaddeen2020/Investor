import { ButtonLink } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { sampleProject } from "@/data/project";
import { formatNumber } from "@/lib/format";
import styles from "./Hero.module.css";

export function Hero() {
  const { title, total, budget, breakdown, openingDate, readiness } = sampleProject;
  const largest = Math.max(...breakdown.map((item) => item.amount));

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className="enter">
          <span className={styles.pill}>رحلة من 8 خطوات · مجانية للبدء</span>
          <h1>
            من فكرة مشروعك إلى الافتتاح،
            <br />
            بأرقام حقيقية وخطة جاهزة
          </h1>
          <p>
            اختر مشروعك الاستثماري، وتعرّف على متطلباته وأسعارها، وقارن العقارات، وادرس المنافسين، وأنهِ
            التراخيص، واحصل على ميزانية وخطة تنفيذ في ملف واحد.
          </p>
          <div className={styles.buttons}>
            <ButtonLink href="/journey/discover" variant="gold">
              ابدأ رحلتك الآن
            </ButtonLink>
            <ButtonLink href="/my-project" variant="ghostLight">
              استعرض المشاريع
            </ButtonLink>
          </div>
        </div>

        <div className={`${styles.card} enter enter-late`}>
          <div className={styles.cardHead}>
            <span>{title}</span>
            {total <= budget && <span className={styles.badge}>ضمن الميزانية</span>}
          </div>
          <p className={styles.total}>
            {formatNumber(total)} <small>ر.س</small>
          </p>
          <ul className={styles.breakdown}>
            {breakdown.map((item) => (
              <li key={item.label}>
                <div>
                  <span>{item.label}</span>
                  <strong>{formatNumber(item.amount)}</strong>
                </div>
                <ProgressBar
                  label={item.label}
                  value={(item.amount / largest) * 100}
                  color={item.color}
                />
              </li>
            ))}
          </ul>
          <dl className={styles.summary}>
            <div>
              <dt>موعد الافتتاح</dt>
              <dd>{openingDate}</dd>
            </div>
            <div>
              <dt>الجاهزية</dt>
              <dd>{readiness}%</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
