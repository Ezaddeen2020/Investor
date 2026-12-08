import type { Metadata } from "next";
import { Sources } from "@/features/admin/Sources";

export const metadata: Metadata = { title: "مصادر البيانات" };

export default function AdminSourcesPage() {
  return <Sources />;
}
