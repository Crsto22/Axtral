import { FaqDeck } from "@/components/sections/FaqDeck";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HorizontalStage } from "@/components/sections/HorizontalStage";
import { Pricing } from "@/components/sections/Pricing";
import { Promises } from "@/components/sections/Promises";
import { Services } from "@/components/sections/Services";
import { StudyPanel } from "@/components/sections/StudyPanel";
import { Testimonials } from "@/components/sections/Testimonials";
import { Timeline } from "@/components/sections/Timeline";
import { Marquee } from "@/components/ui/Marquee";

export default function Home() {
  return (
    <main className="relative">
      <Hero />

      <Marquee
        items={[
          "Presencia web",
          "Páginas de conversión",
          "Sistemas a medida",
          "Productos móviles",
          "IA aplicada",
          "Identidad digital",
        ]}
      />

      <HorizontalStage>
        <StudyPanel />
        <Promises />
      </HorizontalStage>

      <Services />
      <Timeline />
      <FaqDeck />
      <Pricing />
      <Testimonials />
      <FinalCta />
    </main>
  );
}
