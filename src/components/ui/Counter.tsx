"use client";

import styles from "./ui.module.css";

type Props = {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

/** عدّاد − العدد + */
export function Counter({ label, value, unit, min, max, onChange }: Props) {
  return (
    <div className={styles.field} role="group" aria-label={label}>
      <span className={styles.label}>{label}</span>
      <div className={styles.counter}>
        <button type="button" aria-label="إنقاص" disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <span><b>{value}</b> {unit}</span>
        <button type="button" aria-label="زيادة" disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}
