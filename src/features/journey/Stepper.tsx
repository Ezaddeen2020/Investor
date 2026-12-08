import Link from "next/link";
import { journeySteps } from "@/data/journey";
import { stepRoutes } from "./routes";
import styles from "./Shell.module.css";

export function Stepper({ current }: { current: number }) {
  return (
    <nav className={styles.stepper} aria-label="خطوات الرحلة">
      <ol>
        {journeySteps.map((step, index) => {
          const number = index + 1;
          const state = number < current ? styles.done : number === current ? styles.current : "";
          return (
            <li key={step.title} className={state}>
              <Link href={stepRoutes[index]} aria-current={number === current ? "step" : undefined}>
                <span className={styles.dot}>{number < current ? "✓" : number}</span>
                <span className={styles.stepName}>{step.title}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
