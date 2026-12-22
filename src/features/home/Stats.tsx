import styles from "./Stats.module.css";

const stats = [
  { value: "8", label: "خطوات من الفكرة إلى الخطة" },
  { value: "3", label: "مشاريع: مقهى · مطعم · صالون" },
  { value: "300+", label: "معدة ومنتج بأسعار المتاجر" },
  { value: "120+", label: "بند تكلفة محسوب" },
];

export function Stats() {
  return (
    <section className={`container ${styles.stats} reveal`} aria-label="المنصة بالأرقام">
      {stats.map((stat) => (
        <div key={stat.label}>
          <strong dir="ltr">{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </section>
  );
}
