import { Header } from "@/components/header";
import { TrustStrip } from "@/components/trust-strip";
import { HeroSection } from "@/components/sections/hero-section";
import { PainPointsSection } from "@/components/sections/pain-points-section";
import { RecyappFlowSection } from "@/components/sections/recyapp-flow-section";
import { DigitalQuoteSection } from "@/components/sections/digital-quote-section";
import { SpeedReassuranceSection } from "@/components/sections/speed-reassurance-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { ContactFormSection } from "@/components/sections/contact-form-section";
import { Footer } from "@/components/footer";
import { MobileBottomBar } from "@/components/mobile-bottom-bar";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Header />
      <HeroSection />
      <TrustStrip />
      <PainPointsSection />
      <RecyappFlowSection />
      <DigitalQuoteSection />
      <SpeedReassuranceSection />
      <TestimonialsSection />
      <ContactFormSection />
      <Footer />
      <MobileBottomBar />
    </main>
  );
}
