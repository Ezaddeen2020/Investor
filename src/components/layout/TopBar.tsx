import styles from "./TopBar.module.css";

export function TopBar() {
  return (
    <div className={styles.bar} data-site-chrome>
      <p>منصة إرشادية لتأسيس المشاريع في المملكة العربية السعودية · الأرقام تقديرية وتُحدَّث من مصادرها</p>
      <div className={styles.badges}>
        <span>[شعار الجهة المعتمِدة]</span>
        <span>[رقم ترخيص المنصة]</span>
      </div>
    </div>
  );
}
