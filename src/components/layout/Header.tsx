"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { currentUser } from "@/data/project";
import { useProject } from "@/store/ProjectStore";
import { formatSAR } from "@/lib/format";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/my-project", label: "اختيار المشروع" },
  { href: "/journey", label: "متطلبات المشروع" },
  { href: "/compare", label: "مقارنة الخطط" },
  { href: "/advisor", label: "المستشار الذكي" },
];

export function Header() {
  const pathname = usePathname();
  const { totals } = useProject();
  const [open, setOpen] = useState(false);

  // سلة التكاليف تابعة لقسم "اختيار المشروع" كما في التصميم
  const section = pathname === "/cart" ? "/my-project" : pathname;
  const isActive = (href: string) =>
    href === "/" ? section === "/" : section.startsWith(href);

  return (
    <header className={styles.header} data-site-header>
      <Logo />

      <button
        type="button"
        className={styles.menuButton}
        aria-label="القائمة"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        <Icon name="menu" size={24} />
      </button>

      <nav id="main-nav" className={`${styles.nav} ${open ? styles.open : ""}`}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={styles.link}
            aria-current={isActive(link.href) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className={styles.actions}>
        <span className={styles.city}>{currentUser.city}</span>
        <Link href="/cart" className={styles.cart}>
          <Icon name="cart" size={18} />
          <span>سلة التكاليف · {formatSAR(totals.total)}</span>
        </Link>
        <span className={styles.user}>
          <span className={styles.avatar} aria-hidden="true">
            {currentUser.initial}
          </span>
          {currentUser.name}
        </span>
      </div>
    </header>
  );
}
