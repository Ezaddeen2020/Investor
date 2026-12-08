import type { Metadata } from "next";
import { PropertiesStep } from "@/features/journey/PropertiesStep";

export const metadata: Metadata = { title: "استكشاف العقارات" };

export default function PropertiesPage() {
  return <PropertiesStep />;
}
