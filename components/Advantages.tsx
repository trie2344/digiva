
const advantages = [
  {
    icon: "ads_click",
    title: "Fokus Konversi",
    description:
      "Tombol aksi diarahkan untuk memudahkan pengunjung menghubungi layanan.",
  },
  {
    icon: "speed",
    title: "Siap Ditemukan & Cepat",
    description:
      "Struktur halaman ditata agar ramah mesin pencari dan nyaman dibuka dengan pemuatan yang lancar.",
  },
  {
    icon: "devices",
    title: "Nyaman di Semua Layar",
    description:
      "Tampilan menyesuaikan layar HP maupun desktop agar informasi dan tombol tetap mudah diakses.",
  },
  {
    icon: "verified_user",
    title: "Dukungan yang Jelas",
    description:
      "Komunikasi tetap terbuka setelah rilis sehingga Anda lebih tenang saat mengelola atau menyesuaikan website.",
  },
];

export default function Advantages() {
  return (
    <section
      id="keunggulan"
      className="w-full bg-bg-main py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">

        {/* HEADER */}
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12 lg:mb-14 lg:gap-20">

          {/* LEFT: TITLE */}
          <div>
            <span className="font-label text-label-md font-semibold uppercase tracking-[0.12em] text-muted">
              Mengapa Memilih AHONKA
            </span>

            <h2 className="mt-4 font-headline text-headline-lg-mobile font-bold text-text-main lg:text-headline-lg">
             Keuntungan Memilih Kami
            </h2>
          </div>

          {/* RIGHT: DESCRIPTION */}
          <div className="max-w-2xl md:justify-self-end">
            <p className="text-body-md leading-relaxed text-muted lg:text-body-lg">
              Kami menggabungkan desain, teknologi, dan strategi untuk
              membangun website yang mendukung kebutuhan bisnis Anda.
            </p>
          </div>
        </div>

        {/* ADVANTAGES GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item, index) => (
            <article
              key={item.title}
              className="group relative flex min-h-[250px] flex-col overflow-hidden border border-border-subtle bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg sm:p-7"
            >
              {/* NUMBER */}
              <span className="absolute right-6 top-6 font-label text-xs font-semibold tracking-widest text-muted/50">
                0{index + 1}
              </span>

              {/* ICON */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-dark-text">
                <span className="material-symbols-outlined text-2xl">
                  {item.icon}
                </span>
              </div>

              {/* CONTENT */}
              <div className="mt-auto pt-10">
                <h3 className="font-headline text-headline-sm font-semibold leading-snug text-text-main">
                  {item.title}
                </h3>

                <p className="mt-3 text-body-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>

              {/* BOTTOM ACCENT */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
