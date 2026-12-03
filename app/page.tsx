import { Suspense } from "react";
import Hero from "@/components/Hero";
import Advantages from "@/components/Advantages";
import ClientTrust from "@/components/ClientTrust";
import Services from "@/components/Services";
import AboutUs from "@/components/AboutUs";

import Portfolio from "@/components/Portfolio";
// import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import BlogSection from "@/components/BlogSection";
import Workflow from "@/components/Workflow";


export default function Home() {
  return (
    <main className="w-full bg-bg-main pt-20">
      <Hero />
      <ClientTrust />
      {/* <Advantages/> */}
       <Portfolio limit={6} />
       <Services limit={3} />
       
      {/* <AboutUs />
      <Services limit={3} /> */}
       {/* <Portfolio limit={2} /> */}
      <Suspense fallback={null}>
  </Suspense>

{/* <ClientTrust /> */}
<Suspense fallback={null}>
  <Testimonials />
  <Advantages/>
</Suspense>
<Workflow/>


      <CTABanner />
      <BlogSection />
      
    </main>
  );
}
