import type { Metadata } from "next";
import { MarketStep } from "@/features/journey/MarketStep";

export const metadata: Metadata = { title: "دراسة السوق والمنافسين" };

export default function MarketPage() {
  return <MarketStep />;
}
