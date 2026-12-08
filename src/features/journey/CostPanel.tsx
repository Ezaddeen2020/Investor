import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatNumber } from "@/lib/format";
import styles from "./CostPanel.module.css";

type Props = {
  title?: string;
  amount: number;
  hint?: React.ReactNode;
  budget?: number;
  delta?: string;
  children?: React.ReactNode;
};

/** صندوق التكلفة الكحلي أعلى اللوحة الجانبية */
export function CostBox({ title = "التكلفة التراكمية", amount, hint, budget, delta }: Props) {
  const percent = budget ? Math.round((amount / budget) * 100) : 0;
  return (
    <div className={styles.box}>
      <span>{title}</span>
      <strong>{formatNumber(amount)} <small>ر.س</small></strong>
      {delta && <em>{delta}</em>}
      {budget ? (
        <>
          <span>{percent}% من ميزانيتك ({formatNumber(budget)})</span>
          <ProgressBar label="من الميزانية" value={percent} color="var(--gold-light)" />
        </>
      ) : null}
      {hint && <span>{hint}</span>}
    </div>
  );
}

export function CostPanel({ children, ...box }: Props) {
  return (
    <Card className={styles.panel}>
      <CostBox {...box} />
      {children}
    </Card>
  );
}

export function Rows({ items }: { items: { label: string; value: number }[] }) {
  return (
    <dl className={styles.rows}>
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{formatNumber(item.value)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ConfidenceSplit({ confirmed, total }: { confirmed: number; total: number }) {
  const percent = total ? (confirmed / total) * 100 : 0;
  return (
    <div className={styles.split}>
      <div className={styles.bar}>
        <span style={{ width: `${percent}%` }} />
      </div>
      <div className={styles.legend}>
        <span>● مؤكدة {formatNumber(confirmed)}</span>
        <span>● تقديرية {formatNumber(total - confirmed)}</span>
      </div>
    </div>
  );
}

export function NextActions({ next, label, cart }: { next: string; label: string; cart?: string }) {
  return (
    <>
      <ButtonLink href={next}>{label}</ButtonLink>
      {cart && <ButtonLink href="/cart" variant="outline">{cart} ←</ButtonLink>}
    </>
  );
}
