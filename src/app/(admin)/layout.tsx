import type { Metadata } from "next";
import { AdminShell } from "@/features/admin/AdminShell";

export const metadata: Metadata = { title: "لوحة الإدارة", robots: { index: false } };

// ملاحظة: لا توجد حماية بعد. يجب إضافة تسجيل الدخول والصلاحيات مع الباك اند.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
