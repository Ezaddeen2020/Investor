import Image from "next/image";
import Link from "next/link";
import styles from "./Showcase.module.css";

/**
 * بانر الصفحة الرئيسية. النص والزر داخل الصورة نفسها، لذلك:
 * - الوصف البديل (alt) يحمل نص الصورة لمن لا يراها
 * - رابط شفاف فوق الزر المرسوم فيها يجعله يعمل فعلاً
 * ملاحظة: تأكد من حق استخدام الصورة تجارياً.
 */
export function Showcase() {
  return (
    <section className={`container ${styles.showcase} reveal`} aria-label="تعريف بالمنصة">
      <div className={styles.frame}>
        <Image
          src="/images/home-banner.jpg"
          alt="من الفكرة إلى النجاح: نحن نرشدك في رحلتك الاستثمارية. منصة متكاملة تساعد المستثمرين على اتخاذ قرارات أفضل واختيار المشاريع الأنسب في قطاع المطاعم والمقاهي."
          width={1672}
          height={941}
          sizes="(max-width: 1320px) 100vw, 1290px"
          className={styles.image}
        />
        <Link href="/my-project" className={styles.button} aria-label="ابدأ رحلتك الاستثمارية" />
      </div>
    </section>
  );
}
