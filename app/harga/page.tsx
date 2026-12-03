
import { Suspense } from "react";
import PageBanner from "@/components/PageBanner";
import Pricing from "@/components/Pricing";
import PricingCTA from "@/components/PricingCTA";

export default function HargaPage() {
  return (
    <main className="w-full bg-bg-main pt-20">
      <PageBanner
        currentPage="Harga"
        title="Investasi Website untuk Mengembangkan Bisnis Anda."
        description="Temukan paket pengembangan website yang sesuai dengan kebutuhan bisnis Anda. Pilih solusi yang tepat untuk membangun kehadiran digital dan mendukung pertumbuhan bisnis."
      />

      <Suspense fallback={null}>
        <Pricing />
      </Suspense>

      <PricingCTA />
    </main>
  );
}
