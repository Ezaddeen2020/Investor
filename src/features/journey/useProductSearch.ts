"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types";

type Data = { products: Product[]; demo: boolean; fetchedAt: string; error?: string };

export function useProductSearch(requirement: string, text: string) {
  const [attempt, setAttempt] = useState(0);
  const [response, setResponse] = useState<{ key: string; data: Data } | null>(null);
  const url = `/api/products?${new URLSearchParams({ requirement, q: text })}`;
  const key = `${url}#${attempt}`;

  useEffect(() => {
    const controller = new AbortController();
    const empty: Data = { products: [], demo: false, fetchedAt: "" };
    fetch(url, { signal: controller.signal })
      .then((res) => res.json())
      .then((body) => setResponse({ key, data: { ...empty, ...body } }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setResponse({ key, data: { ...empty, error: "تعذّر الاتصال بالخادم." } });
        }
      });
    return () => controller.abort();
  }, [url, key]);

  return {
    loading: response?.key !== key,
    data: response?.key === key ? response.data : null,
    retry: () => setAttempt((n) => n + 1),
  };
}
