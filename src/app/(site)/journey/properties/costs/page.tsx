import type { Metadata } from "next";
import { PropertyCostsStep } from "@/features/journey/PropertyCostsStep";

export const metadata: Metadata = { title: "حاسبة تكاليف العقار" };

export default function PropertyCostsPage() {
  return <PropertyCostsStep />;
}
