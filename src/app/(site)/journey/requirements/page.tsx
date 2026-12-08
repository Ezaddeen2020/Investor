import type { Metadata } from "next";
import { RequirementsStep } from "@/features/journey/RequirementsStep";

export const metadata: Metadata = { title: "فهم متطلبات المشروع" };

export default function RequirementsPage() {
  return <RequirementsStep />;
}
