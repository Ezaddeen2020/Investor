"use client";

import Link from "next/link";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { journeySteps } from "@/data/journey";
import { useProject } from "@/store/ProjectStore";
import { stepRoutes } from "./routes";
import { Stepper } from "./Stepper";
import styles from "./Shell.module.css";

type Props = {
  step: number;
  title: string;
  subtitle: string;
  eyebrow?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
};

export function JourneyShell({ step, title, subtitle, eyebrow, aside, children }: Props) {
  const { project, city } = useProject();
  const done = step - 1;

  return (
    <div className={`container ${styles.page}`}>
      <Stepper current={step} />
      <div className={`${styles.layout} ${aside ? "" : styles.noAside}`}>
        <div className={styles.sidebar}>
          <div className={styles.projectBox}>
            <small>مشروعك</small>
            <strong>{project.name} · {city}</strong>
            <ProgressBar label="تقدم الرحلة" value={(done / journeySteps.length) * 100} />
            <small>أنجزت {done} من {journeySteps.length} خطوات</small>
          </div>
          <ol>
            {journeySteps.map((item, index) => (
              <li key={item.title}>
                <Link href={stepRoutes[index]} aria-current={index + 1 === step ? "step" : undefined}>
                  <span className={`${styles.dot} ${index < done ? styles.dotDone : ""}`}>
                    {index < done ? "✓" : index + 1}
                  </span>
                  {item.title}
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.content}>
          <header>
            <small>{eyebrow ?? `الخطوة ${step} من ${journeySteps.length}`}</small>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </header>
          {children}
        </div>

        {aside && <aside className={styles.aside}>{aside}</aside>}
      </div>
    </div>
  );
}
