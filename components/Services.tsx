
const services = [
  {
    number: "01",
    category: "CORP",
    title: "Website Company Profile",
    description:
      "Bangun kepercayaan calon klien dan partner lewat profil usaha, daftar layanan, serta jalur kontak resmi yang jelas",
    detail: "Cocok untuk jasa,kontraktor,konsultan,dan perusahaan.",
  },
  {
    number: "02",
    category: "CONVERT",
    title: "Landing Page",
    description:
      "Sampaikan satu penawaran utama secara terfokus dengan alur baca yang mengarahkan pengunjung ke kontak atau pemesanan.",
    detail: "Cocok untuk promo,produk unggulan,dan kampanye iklan",
  },
  {
    number: "03",
    category: "COMMERCE",
    title: "Toko Online (E-Commerce)",
    description:
      "Hadirkan katalog produk yang teratur dengan alur pemesanan mandiri, informasi ongkir, dan kemudahan transaksi.",
    detail: "Cocok untuk brand produk dan toko ritel",
  },
  {
    number: "04",
    category: "CMS",
    title: "Website WordPress",
    description:
      "Kelola website Anda secara fleksibel. Website berbasis WordPress memberikan kendali mandiri untuk mengedit halaman, mengunggah portofolio, mempublikasikan artikel, tanpa harus tergantung pada developer.",
    detail: "CMS Intuitif · Mudah Dikelola",
  },
  {
    number: "05",
    category: "REVAMP",
    title: "Pembaruan Website (Redesign)",
    description:
      "Saatnya website Anda berkembang bersama bisnis. Kami merombak website lama agar memiliki tampilan estetis kontemporer, struktur rapi, performa cepat, dan keamanan server yang terjamin.",
    detail: "Modernisasi · Speed Optimization",
  },
  {
    number: "06",
    category: "CUSTOM",
    title: "Pengembangan Website Khusus",
    description:
      "Solusi digital yang mengikuti cara kerja bisnis Anda. Kami mengembangkan portal web internal, sistem booking kustom, kalkulator interaktif, atau integrasi API kompleks sesuai alur operasional.",
    detail: "Custom Stack · API Integration",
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
        <div className="grid grid-cols-1 gap-8 pb-10 sm:pb-12 lg:grid-cols-2 lg:items-end lg:gap-16 lg:pb-14">

          <div>
            <p className="relative mb-6 inline-flex px-3 py-2 font-label text-label-md font-semibold uppercase tracking-[0.12em] text-muted">
              <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-accent/50" />
              <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-accent/50" />
              Layanan Kami
            </p>

            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary lg:text-headline-lg">
              Solusi Sesuai Kebutuhan
            </h2>
          </div>

          <div className="max-w-2xl lg:justify-self-end">
            <p className="text-body-md leading-relaxed text-muted lg:text-body-lg">
              Pilih jenis website yang paling pas dengan tahap dan target bisnis Anda saat ini.
            </p>
          </div>
        </div>

        {/* SERVICE GRID */}
        <div className="grid grid-cols-1 gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {visibleServices.map((service) => (
            <article
              key={service.number}
              className="group flex min-h-[340px] flex-col justify-between border border-border-subtle bg-bg-main p-6 shadow-[0_2px_12px_rgba(0,0,0,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_8px_24px_rgba(0,0,0,0.07)] sm:p-7 lg:min-h-[360px] lg:p-8"
            >
              <div>
                {/* NUMBER AND CATEGORY */}
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm font-semibold tracking-[0.12em] text-muted">
                    {service.number} / {service.category}
                  </span>

                  <span className="material-symbols-outlined text-xl text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary">
                    north_east
                  </span>
                </div>

                {/* TITLE */}
                <h3 className="mt-12 font-headline text-headline-sm font-semibold leading-snug text-primary">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 text-body-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>

              {/* SERVICE DETAIL */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
                <span className="font-label text-label-sm font-semibold uppercase tracking-[0.08em] text-muted">
                  {service.detail}
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
