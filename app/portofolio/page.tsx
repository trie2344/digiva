
import PageBanner from "@/components/PageBanner";
import Portfolio from "@/components/Portfolio";

export default function PortofolioPage() {
  return (
    <main className="w-full bg-bg-main pt-20">
      <PageBanner
        currentPage="Portofolio"
        title="Eksplorasi Desain dan Konsep Website."
        description="Lihat berbagai eksplorasi konsep website yang menggambarkan pendekatan desain, struktur informasi, dan pengalaman digital untuk berbagai kebutuhan bisnis."
      />

      <Portfolio />
    </main>
  );
}
