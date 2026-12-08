import type { Metadata } from "next";
import { PlanStep } from "@/features/journey/PlanStep";

export const metadata: Metadata = { title: "خطة التنفيذ والتجهيز" };

export default function PlanPage() {
  return <PlanStep />;
}
