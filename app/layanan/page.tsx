import { Suspense } from "react";
import PageBanner from "@/components/PageBanner";
import Services from "@/components/Services";
import Advantages from "@/components/Advantages";
import Workflow from "@/components/Workflow";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";

export default function LayananPage() {
  return (
    <main className="w-full bg-bg-main pt-20">
      <PageBanner
        currentPage="Layanan"
        title="Solusi Website untuk Kebutuhan Bisnis Anda."
        description="Temukan layanan pengembangan website yang dirancang untuk membangun kehadiran digital, meningkatkan pengalaman pelanggan, dan mendukung pertumbuhan bisnis."
      />

      <Services />
      <Advantages />
      <Workflow />

<Suspense fallback={null}>
  <Pricing />
</Suspense>

<FAQ />
    </main>
  );
}
