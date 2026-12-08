import styles from "./ProgressBar.module.css";

type Props = { value: number; label: string; color?: string };

export function ProgressBar({ value, label, color = "var(--blue)" }: Props) {
  const percent = Math.min(100, Math.max(0, value));
  return (
    <div
      className={styles.track}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={styles.fill} style={{ width: `${percent}%`, background: color }} />
    </div>
  );
}
