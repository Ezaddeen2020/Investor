import type { Metadata } from "next";
import { GovernmentStep } from "@/features/journey/GovernmentStep";

export const metadata: Metadata = { title: "التأسيس الحكومي والقانوني" };

export default function GovernmentPage() {
  return <GovernmentStep />;
}
