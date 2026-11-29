
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ClientTrust from "@/components/ClientTrust";
import Services from "@/components/Services";
import RevealObserver from "@/components/RevealObserver";
import Advantages from "@/components/Advantages";
import Portfolio from "@/components/Portfolio";
import Workflow from "@/components/Workflow";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main className="w-full pt-20 bg-bg-main">
        <Hero />
        <ClientTrust />
        <Services />
        <Workflow />
        <Portfolio />
        <Testimonials />
        
        
        <Pricing />
        <Advantages />
        <CTABanner />
        
                
                
                
               
        
        <Contact />
        
        
         
        
        <FAQ />
        
      </main>

      <FloatingWhatsApp />
      <Footer />
      <RevealObserver />
    </>
  );
}
