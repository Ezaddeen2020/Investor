import type { Metadata } from "next";
import { Overview } from "@/features/admin/Overview";

export const metadata: Metadata = { title: "لوحة الإدارة" };

export default function AdminOverviewPage() {
  return <Overview />;
}
