"use client";

import { useEffect, useState } from "react";
import type { PricesResponse } from "@/lib/prices/types";

/**
 * يجلب أسعار المنتج الذي ضغط عليه المستخدم فقط (null = لا طلب).
 * رد الطلب القديم يُهمل إذا ضغط المستخدم على منتج آخر.
 */
export function usePrices(productId: string | null) {
  const [attempt, setAttempt] = useState(0);
  const [response, setResponse] = useState<{ key: string; data: PricesResponse } | null>(null);
  const key = productId ? `${productId}#${attempt}` : null;

  useEffect(() => {
    if (!productId || !key) return;
    const controller = new AbortController();
    const failed: PricesResponse = { items: [], fetchedAt: null, demo: false, limitReached: false, googleUrl: "" };
    // ?mock=empty|error|limit في رابط الصفحة لتجربة الحالات (وضع mock فقط)
    const scenario = new URLSearchParams(window.location.search).get("mock");
    const query = scenario ? `?${new URLSearchParams({ mock: scenario })}` : "";

    fetch(`/api/prices/${encodeURIComponent(productId)}${query}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((body) => setResponse({ key, data: { ...failed, ...body } }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setResponse({ key, data: { ...failed, error: "تعذّر الاتصال بالخادم." } });
        }
      });
    return () => controller.abort();
  }, [productId, key]);

  const current = key && response?.key === key ? response.data : null;
  return {
    loading: key !== null && current === null,
    data: current,
    /** يعمل بضغط المستخدم فقط، لا توجد إعادة محاولة تلقائية */
    retry: () => setAttempt((n) => n + 1),
  };
}
