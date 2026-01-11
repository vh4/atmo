import { Hero } from "@/components/sections/hero";
import { BentoGrid } from "@/components/sections/bento-grid";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Pricing } from "@/components/sections/pricing";
import { ContactFooter } from "@/components/sections/contact-footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Hero />
      <BentoGrid />
      <ProcessTimeline />
      <Pricing />
      <ContactFooter />
    </main>
  );
}
