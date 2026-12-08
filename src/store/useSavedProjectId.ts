"use client";

import { useSyncExternalStore } from "react";
import { projects, type ProjectTemplate } from "@/data/projects";

/**
 * يحفظ المشروع المختار في المتصفح فيبقى بعد تحديث الصفحة.
 * عند ربط قاعدة البيانات يُحفظ مع حساب المستثمر بدلاً من هنا.
 */
const KEY = "mustathmir:project";
const fallback: ProjectTemplate["id"] = "cafe";
const listeners = new Set<() => void>();
let memory: string | null = null; // يُستخدم إذا منع المتصفح التخزين

function read(): ProjectTemplate["id"] {
  let value = memory;
  try {
    value = window.localStorage.getItem(KEY) ?? memory;
  } catch {}
  return projects.find((p) => p.id === value)?.id ?? fallback;
}

function save(id: ProjectTemplate["id"]) {
  memory = id;
  try {
    window.localStorage.setItem(KEY, id);
  } catch {}
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

export function useSavedProjectId() {
  const id = useSyncExternalStore(subscribe, read, () => fallback);
  return [id, save] as const;
}
