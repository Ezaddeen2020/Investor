import type { Metadata } from "next";
import { BudgetStep } from "@/features/journey/BudgetStep";

export const metadata: Metadata = { title: "الميزانية والجدوى" };

export default function BudgetPage() {
  return <BudgetStep />;
}
