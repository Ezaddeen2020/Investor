import { ButtonLink } from "@/components/ui/Button";
import styles from "./CtaBanner.module.css";

export function CtaBanner() {
  return (
    <section className={`container ${styles.banner} reveal`}>
      <div>
        <h2>جاهز تعرف تكلفة مشروعك؟</h2>
        <p>ابدأ مجاناً، ويُحفظ مشروعك تلقائياً.</p>
      </div>
      <ButtonLink href="/journey/discover" variant="gold">
        ابدأ الآن
      </ButtonLink>
    </section>
  );
}
