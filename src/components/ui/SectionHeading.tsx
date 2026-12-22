import styles from "./SectionHeading.module.css";

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className={`${styles.heading} reveal`}>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}
