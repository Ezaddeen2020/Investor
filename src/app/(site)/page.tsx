import { CtaBanner } from "@/features/home/CtaBanner";
import { Features } from "@/features/home/Features";
import { Hero } from "@/features/home/Hero";
import { JourneyOverview } from "@/features/home/JourneyOverview";
import { Stats } from "@/features/home/Stats";
import { Trust } from "@/features/home/Trust";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <JourneyOverview />
      <Features />
      <Trust />
      <CtaBanner />
    </>
  );
}
