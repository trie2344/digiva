
import PageBanner from "@/components/PageBanner";
import Services from "@/components/Services";
import Advantages from "@/components/Advantages";
import Workflow from "@/components/Workflow";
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
      <Workflow />
      <Advantages />
      <FAQ />
    </main>
  );
}
