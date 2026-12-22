import { CtaBanner } from "@/features/home/CtaBanner";
import { Features } from "@/features/home/Features";
import { RevealOnScroll } from "@/features/home/RevealOnScroll";
import { Hero } from "@/features/home/Hero";
import { JourneyOverview } from "@/features/home/JourneyOverview";
import { Showcase } from "@/features/home/Showcase";
import { Stats } from "@/features/home/Stats";
import { Trust } from "@/features/home/Trust";

export default function HomePage() {
  return (
    <>
      <RevealOnScroll />
      <Hero />
      <Stats />
      <Showcase />
      <JourneyOverview />
      <Features />
      <Trust />
      <CtaBanner />
    </>
  );
}
