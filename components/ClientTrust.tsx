
const commitments = [
  {
    number: "01",
    category: "DISCOVERY",
    icon: "target",
    title: "Arah Jelas",
    description:
      "Struktur halaman mengikuti tujuan bisnis—membangun kredibilitas, menjaring prospek, atau jualan langsung." },
  {
    number: "02",
    category: "BRAND IDENTITY",
    icon: "palette",
    title: "Identitas Konsisten",
    description:
      "Pilihan warna, huruf, dan tata letak selaras dengan karakter bisnis agar terasa utuh."
    },
  {
    number: "03",
    category: "EXPERIENCE",
    icon: "devices",
    title: "Alur yang Mudah Diikuti",
    description:
    "Informasi diurutkan secara logis sehingga pengunjung tahu apa yang perlu dibaca dan langkah apa yang harus diambil."  
  },
  {
    number: "04",
    category: "SCALABILITY",
    icon: "trending_up",
    title: "Siap Berkembang",
    description:
      "Fondasi halaman disusun teratur agar mudah disesuaikan saat bisnis bertambah besar.",
  },
];

export default function ClientTrust() {
  return (
    <section
      id="komitmen-kami"
      className="w-full border-y border-border-subtle bg-bg-main py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">

        {/* SECTION HEADING - TWO COLUMNS */}
        <div className="mb-12 grid grid-cols-1 gap-8 sm:mb-16 lg:mb-20 lg:grid-cols-2 lg:items-end lg:gap-16">

          {/* LEFT COLUMN */}
          <div>
            <p className="mb-5 font-label text-label-md font-semibold uppercase tracking-[0.12em] text-muted">
              Komitmen Kami
            </p>

            <h2 className="font-headline text-headline-lg-mobile font-bold text-primary lg:text-headline-lg">
              Lebih dari Sekadar Website.
            </h2>
          </div>

          {/* RIGHT COLUMN */}
          <div className="max-w-2xl lg:justify-self-end">
            <p className="mt-7 text-body-md leading-relaxed text-muted lg:text-body-lg">
              Setiap halaman disusun agar pengunjung cepat memahami keunggulan bisnis Anda dan tahu langkah apa yang harus dilakukan selanjutnya.
            </p>
          </div>
        </div>

        {/* COMMITMENT CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {commitments.map((item) => (
            <article
              key={item.number}
              className="group relative flex min-h-[290px] flex-col border border-border-subtle bg-bg-main p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary sm:p-7 lg:min-h-[310px] lg:p-8"
            >

              {/* NUMBER AND ICON */}
              <div className="flex items-center justify-between">
                <span className="font-label text-xs text-muted">
                  / {item.category}
                </span>

                <span className="material-symbols-outlined text-2xl text-muted transition-colors duration-300 group-hover:text-primary">
                  {item.icon}
                </span>
              </div>

              {/* CATEGORY
              <p className="mt-10 font-label text-label-sm font-semibold uppercase tracking-[0.12em] text-muted">
                {item.category}
              </p> */}

              {/* TITLE */}
              <h3 className="mt-10 font-headline text-headline-sm font-semibold leading-snug text-primary">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-3 text-body-sm leading-relaxed text-muted">
                {item.description}
              </p>

              {/* BOTTOM ACCENT */}
              <div className="mt-auto flex items-center pt-8">
                <span className="h-0.5 w-8 bg-primary transition-all duration-300 group-hover:w-14" />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
