import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { Services } from "@/components/site/Services";
import { Calculator } from "@/components/site/Calculator";
import { Projects } from "@/components/site/Projects";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { SolarAdvisor } from "@/components/site/SolarAdvisor";
import { Blog } from "@/components/site/Blog";
import { Contact } from "@/components/site/Contact";
import { MapSection } from "@/components/site/MapSection";
import { StatsCounter } from "@/components/site/StatsCounter";
import { FAQ } from "@/components/site/FAQ";
import { CtaBanner } from "@/components/site/CtaBanner";
import { FloatingActions } from "@/components/site/FloatingActions";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <div className="overflow-x-hidden bg-background">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <StatsCounter />
        <Calculator />
        <Projects />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <SolarAdvisor />
        <FAQ />
        <Blog />
        <CtaBanner />
        <Contact />
        <MapSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
