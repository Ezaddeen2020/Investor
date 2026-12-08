import type { Metadata } from "next";
import { Dashboard } from "@/features/project/Dashboard";

export const metadata: Metadata = { title: "اختيار المشروع" };

export default function MyProjectPage() {
  return <Dashboard />;
}
