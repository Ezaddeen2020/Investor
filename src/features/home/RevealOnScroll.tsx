"use client";

import { useEffect, useLayoutEffect } from "react";

/**
 * يُظهر عناصر .reveal بحركة عندما تدخل الشاشة أثناء التمرير.
 * يعمل في كل المتصفحات. بدون جافاسكربت تبقى العناصر ظاهرة.
 */
export function RevealOnScroll() {
  // نفعّل الإخفاء الأولي بعد تحميل الصفحة مباشرة، حتى لا تختفي العناصر لمن لا يشغّل جافاسكربت
  useLayoutEffect(() => {
    document.documentElement.classList.add("reveal-js");
    return () => document.documentElement.classList.remove("reveal-js");
  }, []);

  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>(".reveal")];
    // العناصر المتجاورة تتأخر قليلاً عن بعضها
    items.forEach((el) => {
      const siblings = [...(el.parentElement?.children ?? [])].filter((c) => c.classList.contains("reveal"));
      el.style.setProperty("--reveal-delay", `${(siblings.indexOf(el) % 4) * 110}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // عنصر تجاوزناه بالتمرير السريع يظهر فوراً حتى لا يبقى مخفياً
          const passed = entry.boundingClientRect.bottom < 0;
          if (!entry.isIntersecting && !passed) continue;
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
