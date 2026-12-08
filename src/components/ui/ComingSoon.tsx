import { ButtonLink } from "./Button";
import styles from "./ComingSoon.module.css";

export function ComingSoon({ title }: { title: string }) {
  return (
    <section className={`container ${styles.wrap}`}>
      <h1>{title}</h1>
      <p>هذه الصفحة قيد التنفيذ.</p>
      <ButtonLink href="/">العودة للرئيسية</ButtonLink>
    </section>
  );
}
