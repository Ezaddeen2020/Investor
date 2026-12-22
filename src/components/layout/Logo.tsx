import Image from "next/image";
import Link from "next/link";
import styles from "./Logo.module.css";

export function Logo() {
  return (
    <Link href="/" className={styles.logo}>
      <Image src="/logo/logo.png" alt="" width={48} height={48} priority className={styles.mark} />
      <span>
        <strong>مستثمر</strong>
        <small>منصة تأسيس المشاريع</small>
      </span>
    </Link>
  );
}
