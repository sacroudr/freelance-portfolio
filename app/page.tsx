import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Packs } from "@/components/sections/Packs";
import { Plans } from "@/components/sections/Plans";
import { Options } from "@/components/sections/Options";
import { Process } from "@/components/sections/Process";
import { SocialProof } from "@/components/sections/SocialProof";
import { About } from "@/components/sections/About";
import { CapacityNote } from "@/components/sections/CapacityNote";
import { CtaFinal } from "@/components/sections/CtaFinal";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* Transparent, elevated layer: scrolls over the fixed shader while
            letting it show through (cards stay opaque and float on top). */}
        <div className="relative z-10">
          <Packs />
          <Plans />
          <Options />
          <Process />
          <SocialProof />
          <About />
          <CapacityNote />
          <CtaFinal />
        </div>
      </main>
      <Footer />
    </>
  );
}
