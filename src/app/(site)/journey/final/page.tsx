import type { Metadata } from "next";
import { FinalStep } from "@/features/journey/FinalStep";

export const metadata: Metadata = { title: "البيانات النهائية" };

export default function FinalPage() {
  return <FinalStep />;
}
