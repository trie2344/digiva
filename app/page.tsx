
import { Suspense } from "react";
import Hero from "@/components/Hero";
import ClientTrust from "@/components/ClientTrust";
import Services from "@/components/Services";
import AboutUs from "@/components/AboutUs";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import BlogSection from "@/components/BlogSection";

export default function Home() {
  return (
    <main className="w-full bg-bg-main pt-20">
      <Hero />
      <AboutUs />
      <Services limit={3} />
      <Portfolio limit={2} />
      <ClientTrust />

      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>

      <CTABanner />

      <Suspense fallback={null}>
        <BlogSection />
      </Suspense>
    </main>
  );
}
