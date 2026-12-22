import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journeySteps } from "@/data/journey";
import styles from "./Section.module.css";

export function JourneyOverview() {
  return (
    <section className={`container ${styles.section}`}>
      <SectionHeading title="رحلة واضحة من 8 خطوات" subtitle="كل خطوة تُنتج قراراً يُحفظ في ملف مشروعك" />
      <ol className={styles.steps}>
        {journeySteps.map((step, index) => (
          <li key={step.title} className="reveal reveal-right">
            <Card className={styles.step}>
              <span className={styles.number}>{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
