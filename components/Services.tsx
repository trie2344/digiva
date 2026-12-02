
const services = [
  {
    number: "01",
    category: "CORP",
    title: "Website Company Profile",
    description:
      "Tampilkan bisnis Anda secara profesional. Website company profile membantu calon pelanggan mengenal bisnis, memahami layanan, melihat keunggulan, dan menemukan informasi kontak resmi dengan mudah.",
    detail: "Citra Brand · Kepercayaan",
    highlight: "Profil Lengkap",
  },
  {
    number: "02",
    category: "CONVERT",
    title: "Landing Page",
    description:
      "Sampaikan penawaran Anda dengan lebih terarah. Landing page dirancang khusus untuk memperkenalkan produk, layanan, atau kampanye promosi tertentu dengan alur persuasif yang mendorong konversi.",
    detail: "High-Conversion · Iklan & Leads",
    highlight: "Fokus Tunggal",
  },
  {
    number: "03",
    category: "COMMERCE",
    title: "Toko Online (E-Commerce)",
    description:
      "Perluas jangkauan penjualan bisnis Anda. Bangun toko online mandiri yang memudahkan pelanggan menjelajahi katalog produk, melakukan pemesanan, dan menyelesaikan transaksi terintegrasi 24 jam.",
    detail: "Payment & Ongkir Otomatis",
    highlight: "Toko Mandiri",
  },
  {
    number: "04",
    category: "CMS",
    title: "Website WordPress",
    description:
      "Kelola website Anda secara fleksibel. Website berbasis WordPress memberikan kendali mandiri untuk mengedit halaman, mengunggah portofolio, mempublikasikan artikel, tanpa harus tergantung pada developer.",
    detail: "CMS Intuitif · Mudah Dikelola",
    highlight: "User-Friendly",
  },
  {
    number: "05",
    category: "REVAMP",
    title: "Pembaruan Website (Redesign)",
    description:
      "Saatnya website Anda berkembang bersama bisnis. Kami merombak website lama agar memiliki tampilan estetis kontemporer, struktur rapi, performa cepat, dan keamanan server yang terjamin.",
    detail: "Modernisasi · Speed Optimization",
    highlight: "Upgrade Total",
  },
  {
    number: "06",
    category: "CUSTOM",
    title: "Pengembangan Website Khusus",
    description:
      "Solusi digital yang mengikuti cara kerja bisnis Anda. Kami mengembangkan portal web internal, sistem booking kustom, kalkulator interaktif, atau integrasi API kompleks sesuai alur operasional.",
    detail: "Custom Stack · API Integration",
    highlight: "Bespoke Code",
  },
];

type ServicesProps = {
  limit?: number;
};

export default function Services({ limit }: ServicesProps) {
  const visibleServices =
    typeof limit === "number" ? services.slice(0, limit) : services;

  return (
    <section
      id="layanan-kami"
      className="w-full border-y border-border-subtle bg-bg-main py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        {/* SECTION HEADER */}
        <div className="grid grid-cols-1 gap-8 border-b border-border-subtle pb-10 sm:pb-12 lg:grid-cols-2 lg:items-end lg:gap-16 lg:pb-14">
          <div>
            <p className="relative mb-6 inline-flex px-3 py-2 font-label text-[10px] font-bold uppercase tracking-[0.2em] text-muted sm:text-xs">
              <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-accent/50" />
              <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-accent/50" />
              Layanan Kami
            </p>

            <h2 className="font-headline text-3xl font-bold leading-[1.12] tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Solusi Website untuk Setiap Kebutuhan Bisnis.
            </h2>
          </div>

          <div className="max-w-2xl lg:justify-self-end">
            <p className="text-sm leading-[1.9] text-muted sm:text-base lg:text-[17px]">
              Setiap bisnis memiliki kebutuhan digital yang berbeda. Kami
              menyediakan solusi website yang fleksibel, mulai dari membangun
              kehadiran digital hingga mengembangkan sistem operasional.
            </p>
          </div>
        </div>

        {/* SERVICE GRID */}
        <div className="grid grid-cols-1 gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {visibleServices.map((service) => (
            <article
              key={service.number}
              className="group flex min-h-[340px] flex-col justify-between border border-border-subtle bg-bg-main p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary sm:p-7 lg:min-h-[360px] lg:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-label text-[10px] tracking-wider text-muted sm:text-xs">
                    {service.number} / {service.category}
                  </span>

                  <span className="material-symbols-outlined text-xl text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary">
                    north_east
                  </span>
                </div>

                <h3 className="mt-12 font-headline text-xl font-semibold leading-snug tracking-tight text-primary sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-[1.9] text-muted">
                  {service.description}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted sm:text-[11px]">
                  {service.detail}
                </span>

                <span className="font-label text-[9px] font-bold uppercase tracking-wider text-secondary sm:text-[10px]">
                  {service.highlight}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
