
const commitments = [
  {
    number: "01",
    category: "DISCOVERY",
    icon: "target",
    title: "Berorientasi pada Bisnis",
    description:
      "Setiap website dirancang dengan memahami kebutuhan, tujuan, dan karakter bisnis agar hasilnya memiliki arah yang jelas.",
  },
  {
    number: "02",
    category: "BRAND IDENTITY",
    icon: "palette",
    title: "Desain yang Terarah",
    description:
      "Tampilan website disesuaikan dengan identitas brand untuk membangun kesan profesional dan konsisten.",
  },
  {
    number: "03",
    category: "EXPERIENCE",
    icon: "devices",
    title: "Pengalaman Pengguna yang Baik",
    description:
      "Informasi disusun secara jelas dengan navigasi yang mudah dipahami dan pengalaman yang nyaman di berbagai perangkat.",
  },
  {
    number: "04",
    category: "SCALABILITY",
    icon: "trending_up",
    title: "Siap untuk Dikembangkan",
    description:
      "Website dibangun dengan mempertimbangkan kebutuhan bisnis saat ini sekaligus peluang pengembangan di masa mendatang.",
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
    <p className="mb-5 font-label text-[10px] font-bold uppercase tracking-[0.2em] text-muted sm:text-xs">
  Komitmen Kami
</p>

    <h2 className="font-headline text-3xl font-bold leading-[1.12] tracking-tight text-primary sm:text-4xl lg:text-5xl">
      Lebih dari Sekadar Website.
    </h2>
  </div>

  {/* RIGHT COLUMN */}
  <div className="max-w-2xl lg:justify-self-end">
    <p className="text-sm leading-[1.9] text-muted sm:text-base lg:text-[17px]">
      Website yang baik bukan hanya tentang tampilan. Website juga harus
      menyampaikan informasi dengan jelas, mencerminkan kualitas bisnis,
      dan memberikan pengalaman yang baik bagi pengunjung.
    </p>

    {/* <p className="mt-4 font-headline text-sm font-medium leading-relaxed text-primary sm:text-base">
      We combine design, strategy, and technology to build websites with purpose.
    </p> */}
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
                  / {item.number}
                </span>

                <span className="material-symbols-outlined text-2xl text-muted transition-colors duration-300 group-hover:text-primary">
                  {item.icon}
                </span>
              </div>

              {/* CATEGORY */}
              <p className="mt-10 text-[9px] font-bold uppercase tracking-[0.18em] text-muted sm:text-[10px]">
                {item.category}
              </p>

              {/* TITLE */}
              <h3 className="mt-3 font-headline text-lg font-semibold leading-snug text-primary sm:text-xl">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-3 text-xs leading-[1.9] text-muted sm:text-sm">
                {item.description}
              </p>

              {/* BOTTOM ACCENT */}
              <div className="mt-auto flex items-center pt-8">
                <span className="h-1 w-8 bg-accent transition-all duration-300 group-hover:w-14" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
