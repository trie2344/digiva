
export default function Workflow() {
  const steps = [
    {
      number: "01",
      icon: "forum",
      title: "Konsultasi & Brief",
      description:
        "Diskusi kebutuhan bisnis, target audiens, referensi desain, serta penyusunan struktur halaman dan penawaran resmi.",
      style: "bg-accent text-primary",
    },
    {
      number: "02",
      icon: "draw",
      title: "UI/UX & Wireframe",
      description:
        "Perancangan tata letak visual modern berorientasi konversi beserta review dan revisi terarah hingga desain disetujui.",
      style: "bg-bg-main border border-border-subtle text-primary",
    },
    {
      number: "03",
      icon: "terminal",
      title: "Development & Integrasi",
      description:
        "Pengembangan kode responsif, pengisian konten, konfigurasi SEO on-page, serta integrasi WhatsApp, Analytics, atau Payment Gateway.",
      style: "bg-bg-main border border-border-subtle text-primary",
    },
    {
      number: "04",
      icon: "rocket_launch",
      title: "QA Testing & Go-Live",
      description:
        "Uji kecepatan dan kompatibilitas perangkat, peluncuran ke domain utama, sesi pelatihan admin, serta garansi teknis 30 hari.",
      style: "bg-primary text-accent",
    },
  ];

  return (
    <section
      className="w-full py-20 lg:py-28 bg-bg-main border-t border-border-subtle relative"
      id="proses-kerja"
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border-subtle text-primary font-semibold text-xs mb-3 shadow-xs">
            <span className="material-symbols-outlined text-[16px]">
              account_tree
            </span>
            Alur Pengerjaan Terstruktur
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl text-primary font-extrabold tracking-tight">
            4 Langkah Mudah Menuju Website Impian Anda
          </h2>

          <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
            Proses kerja transparan dengan milestone jelas di setiap tahap
            agar Anda selalu mengetahui progres proyek secara real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {steps.map((step) => (
            <div
              key={step.number}
              className="p-6 rounded-2xl bg-surface border border-border-subtle shadow-sm relative group hover:border-primary/40 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className={`w-10 h-10 rounded-xl ${step.style} font-black text-sm flex items-center justify-center shadow-xs`}
                >
                  {step.number}
                </span>

                <span className="material-symbols-outlined text-muted group-hover:text-primary transition-colors">
                  {step.icon}
                </span>
              </div>

              <h3 className="text-base font-bold text-primary mb-2">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
