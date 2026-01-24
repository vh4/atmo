import { Hero } from "@/components/sections/hero";
import { TechStack } from "@/components/sections/tech-stack";
import { BentoGrid } from "@/components/sections/bento-grid";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Pricing } from "@/components/sections/pricing";
import { ContactFooter } from "@/components/sections/contact-footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-transparent">
      <Hero />
      <TechStack />
      <BentoGrid />
      <ProcessTimeline />
      <Pricing />
      <ContactFooter />
    </main>
  );
}
