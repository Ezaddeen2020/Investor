import type { Metadata } from "next";
import { DiscoverStep } from "@/features/journey/DiscoverStep";

export const metadata: Metadata = { title: "اكتشاف فكرة النشاط" };

export default function DiscoverPage() {
  return <DiscoverStep />;
}
