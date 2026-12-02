
const steps = [
  {
    number: "01",
    title: "Konsultasi & Perencanaan",
    description:
      "Kami memulai dengan memahami model bisnis, target pengunjung, keunggulan layanan, kebutuhan fitur kunci, serta acuan gaya visual yang Anda kehendaki.",
    label: "Tahap 1: Klarifikasi Kebutuhan",
  },
  {
    number: "02",
    title: "Desain & Konsep",
    description:
      "Kami menyusun kerangka wireframe dan rancangan tampilan menyeluruh sesuai palet brand. Anda dapat mereview dan memberi masukan sebelum kode dikerjakan.",
    label: "Tahap 2: Persetujuan Visual",
  },
  {
    number: "03",
    title: "Pengembangan Website",
    description:
      "Desain diwujudkan menjadi situs fungsional berperforma tinggi, dipadukan dengan konfigurasi server, tata letak teks, konten foto, serta integrasi formulir.",
    label: "Tahap 3: Konstruksi Sistem",
  },
  {
    number: "04",
    title: "Pengujian & Peluncuran",
    description:
      "Uji ketat pada responsivitas layar, kecepatan buka, dan fungsi tautan. Setelah peluncuran resmi, Anda menerima panduan penggunaan mandiri yang praktis.",
    label: "Tahap 4: Serah Terima & Live",
  },
];

export default function Workflow() {
  return (
    <section
      id="proses-pengerjaan"
      className="w-full border-y border-border-subtle bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">

        {/* SECTION HEADER - TWO COLUMNS */}
        <div className="grid grid-cols-1 gap-8 border-b border-border-subtle pb-10 sm:pb-12 lg:grid-cols-2 lg:items-end lg:gap-16 lg:pb-14">

          {/* LEFT COLUMN */}
          <div>
            <p className="relative mb-6 inline-flex px-3 py-2 font-label text-[10px] font-bold uppercase tracking-[0.2em] text-muted sm:text-xs">
              <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-accent/50" />
              <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-accent/50" />
              Proses Pengerjaan
            </p>

            <h2 className="font-headline text-3xl font-bold leading-[1.12] tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Dari Ide hingga Website Siap Diluncurkan.
            </h2>
          </div>

          {/* RIGHT COLUMN */}
          <div className="max-w-2xl lg:justify-self-end">
            <p className="text-sm leading-[1.9] text-muted sm:text-base lg:text-[17px]">
              Kami menerapkan alur kerja yang terstruktur dan terukur agar
              setiap tahap berjalan jelas, transparan, serta selaras dengan
              ekspektasi hasil yang Anda targetkan.
            </p>
          </div>
        </div>

        {/* PROCESS STEPS */}
        <div className="grid grid-cols-1 gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((step) => (
            <article
              key={step.number}
              className="group flex min-h-[340px] flex-col justify-between border border-border-subtle bg-bg-main p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary sm:p-7 lg:min-h-[370px] lg:p-8"
            >
              <div>
                {/* NUMBER */}
                <div className="mb-9 flex items-center justify-between border-b border-border-subtle pb-5">
                  <span className="font-label text-4xl leading-none tracking-tight text-primary sm:text-5xl">
                    {step.number}
                  </span>

                  <span className="h-2.5 w-2.5 bg-accent transition-transform duration-300 group-hover:rotate-45" />
                </div>

                {/* TITLE */}
                <h3 className="font-headline text-xl font-semibold leading-snug text-primary sm:text-2xl">
                  {step.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 text-sm leading-[1.9] text-muted">
                  {step.description}
                </p>
              </div>

              {/* STEP LABEL */}
              <div className="mt-9 border-t border-border-subtle pt-5">
                <span className="font-label text-[9px] font-bold uppercase leading-relaxed tracking-wider text-secondary sm:text-[10px]">
                  {step.label}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
