import type { Metadata } from "next";
import { StaffStep } from "@/features/journey/StaffStep";

export const metadata: Metadata = { title: "الموظفون" };

export default function StaffPage() {
  return <StaffStep />;
}
