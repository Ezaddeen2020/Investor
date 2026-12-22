"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import styles from "./Admin.module.css";

const links: { href: string; label: string; icon: IconName }[] = [
  { href: "/admin", label: "نظرة عامة", icon: "grid" },
  { href: "/admin/products", label: "المنتجات والأسعار", icon: "box" },
  { href: "/admin/districts", label: "الأحياء والإيجارات", icon: "pin" },
  { href: "/admin/fees", label: "الرسوم الحكومية", icon: "bank" },
  { href: "/admin/sources", label: "مصادر البيانات", icon: "database" },
  { href: "/admin/suppliers", label: "الموردون", icon: "truck" },
  { href: "/admin/users", label: "المستخدمون", icon: "users" },
  { href: "/admin/reports", label: "التقارير", icon: "report" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className={styles.shell}>
      <nav className={styles.sidebar} aria-label="أقسام الإدارة">
        <Link href="/" className={styles.brand}>
          <span><Image src="/logo/logo.png" alt="" width={40} height={40} /></span>
          <span><b>مستثمر</b><small>لوحة الإدارة</small></span>
        </Link>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
                <Icon name={link.icon} size={18} />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className={styles.sync}><small>آخر مزامنة للأسعار</small><b>اليوم 08:30 ص</b></p>
      </nav>
      <div className={styles.main}>
        <header className={styles.topbar}>
          <label className={styles.search}>
            <Icon name="search" size={18} />
            <input type="search" placeholder="بحث في المنتجات أو الأحياء أو المستخدمين..." aria-label="بحث" />
          </label>
          <span className={styles.bell}><Icon name="bell" /></span>
          <span className={styles.admin}><i>م</i><span><b>مدير النظام</b><small>admin</small></span></span>
        </header>
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
