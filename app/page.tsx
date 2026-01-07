// app/page.tsx

import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import InstagramSection from "@/components/InstagramSection";
import Services from "@/components/Services";
import WhyChoose from "@/components/WhyChoose";
import WhyServFastBest from "@/components/WhyServFastBest";

export default function Page() {
  return (
    <main className="relative min-h-screen">
      <Hero />
      <Services />
      <WhyChoose />
      <WhyServFastBest />
      <InstagramSection />
      <ContactSection />
    </main>
  );
}
