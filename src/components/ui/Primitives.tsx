import { Card } from "./Card";
import styles from "./ui.module.css";

type Tone = "info" | "neutral" | "danger";

export function Badge({ tone = "info", children }: { tone?: Tone; children: React.ReactNode }) {
  return <span className={`${styles.badge} ${tone === "info" ? "" : styles[tone]}`}>{children}</span>;
}

export function Note({ danger, children }: { danger?: boolean; children: React.ReactNode }) {
  return <p className={`${styles.note} ${danger ? styles.noteDanger : ""}`}>{children}</p>;
}

export function CardTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className={styles.cardTitle}>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}

type StatProps = {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  dark?: boolean;
  color?: string;
  hintColor?: string;
};

export function Stat({ label, value, hint, dark, color, hintColor }: StatProps) {
  return (
    <Card className={`${styles.stat} ${dark ? styles.statDark : ""}`}>
      <span>{label}</span>
      <strong style={{ color }}>{value}</strong>
      {hint && <small style={{ color: hintColor }}>{hint}</small>}
    </Card>
  );
}

export function Table({ head, children }: { head: React.ReactNode[]; children: React.ReactNode }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {head.map((cell, index) => (
              <th key={index} scope="col">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

type Segment = { value: number; color: string };

export function Donut({ segments, size = 170, children }: { segments: Segment[]; size?: number; children: React.ReactNode }) {
  const total = segments.reduce((t, s) => t + s.value, 0) || 1;
  const stops = segments.map((segment, index) => {
    const before = segments.slice(0, index).reduce((t, s) => t + s.value, 0);
    return `${segment.color} ${(before / total) * 100}% ${((before + segment.value) / total) * 100}%`;
  });
  return (
    <div className={styles.donut} style={{ width: size, height: size, background: `conic-gradient(${stops.join(",")})` }}>
      <div>{children}</div>
    </div>
  );
}
