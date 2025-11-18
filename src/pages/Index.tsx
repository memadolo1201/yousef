import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ScrollingBanner from "@/components/ScrollingBanner";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import LegalProcess from "@/components/LegalProcess";
import Testimonials from "@/components/Testimonials";
import OfficeGallery from "@/components/OfficeGallery";
import Articles from "@/components/Articles";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ScrollSection = ({ children, id }: { children: React.ReactNode; id?: string }) => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div ref={ref} id={id} className={`${isVisible ? "animate-fade-up" : "opacity-0"}`}>
      {children}
    </div>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <div id="home" className="animate-fade-down">
          <Hero />
        </div>
        <div className="animate-fade-down-delay-1">
          <ScrollingBanner />
        </div>
        <ScrollSection>
          <About />
        </ScrollSection>
        <ScrollSection>
          <Services />
        </ScrollSection>
        <ScrollSection>
          <WhyChooseUs />
        </ScrollSection>
        <ScrollSection>
          <LegalProcess />
        </ScrollSection>
        <ScrollSection>
          <Testimonials />
        </ScrollSection>
        <ScrollSection>
          <OfficeGallery />
        </ScrollSection>
        <ScrollSection>
          <Articles />
        </ScrollSection>
        <ScrollSection>
          <FAQ />
        </ScrollSection>
        <ScrollSection>
          <Contact />
        </ScrollSection>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
