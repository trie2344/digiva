
import PageBanner from "@/components/PageBanner";
import Contact from "@/components/Contact";

export default function KontakPage() {
  return (
    <main className="w-full bg-bg-main pt-20">
      <PageBanner
        currentPage="Kontak"
        title="Mari Diskusikan Proyek Anda."
        description="Ceritakan kebutuhan website bisnis Anda. Kami siap membantu membahas solusi digital yang sesuai dengan tujuan dan kebutuhan bisnis Anda."
      />

      <Contact />
    </main>
  );
}
