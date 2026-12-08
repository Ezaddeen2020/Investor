import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import styles from "./Logo.module.css";

export function Logo() {
  return (
    <Link href="/" className={styles.logo}>
      <span className={styles.mark}>
        <Icon name="trend" />
      </span>
      <span>
        <strong>مستثمر</strong>
        <small>منصة تأسيس المشاريع</small>
      </span>
    </Link>
  );
}
