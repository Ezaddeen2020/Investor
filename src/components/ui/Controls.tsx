"use client";

import styles from "./ui.module.css";

type Option<T> = { value: T; label: string };

type ChoiceProps<T> = {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  hideLabel?: boolean;
};

export function ChoiceGroup<T extends string | number | boolean>({ label, options, value, onChange, hideLabel }: ChoiceProps<T>) {
  return (
    <div className={styles.field} role="group" aria-label={label}>
      {!hideLabel && <span className={styles.label}>{label}</span>}
      <div className={styles.pills}>
        {options.map((option) => (
          <button
            key={String(option.value)}
            type="button"
            className={styles.pill}
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={styles.switch}
      onClick={() => onChange(!checked)}
    />
  );
}
