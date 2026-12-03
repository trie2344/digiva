
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import Advantages from "@/components/Advantages";
import Contact from "@/components/Contact";

const approaches = [
  {
    number: "01",
    title: "Memahami Kebutuhan",
    description:
      "Setiap proyek dimulai dengan memahami tujuan, kebutuhan, dan tantangan bisnis agar solusi yang dibuat memiliki arah yang jelas.",
  },
  {
    number: "02",
    title: "Merancang Solusi",
    description:
      "Kami menggabungkan desain, struktur, dan pengalaman pengguna untuk menciptakan website yang profesional dan mudah digunakan.",
  },
  {
    number: "03",
    title: "Mengembangkan Website",
    description:
      "Solusi dikembangkan dengan memperhatikan fungsionalitas, responsivitas, dan kebutuhan bisnis.",
  },
];

export default function TentangKamiPage() {
  return (
    <main className="w-full bg-bg-main pt-20">
      {/* PAGE BANNER */}
      <PageBanner
        currentPage="Tentang Kami"
        title="Mengenal AHONKA Digital Solution Studio."
        description="Kami menghadirkan solusi digital dan pengembangan website untuk membantu bisnis membangun kehadiran online yang profesional, terstruktur, dan mudah diakses."
      />

      {/* ABOUT AHONKA */}
      <section className="w-full overflow-hidden px-margin-mobile py-20 md:px-margin-tablet md:py-28 xl:px-margin">
        <div className="mx-auto grid max-w-[1280px] items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* PROFILE */}
          <div className="relative mx-auto w-full max-w-[460px] px-3 pb-8">
            <div className="absolute inset-0 right-8 bottom-8 bg-dark-surface" />
            <div className="absolute -right-1 top-8 h-28 w-28 bg-accent" />

            <div className="relative z-10 aspect-[4/5] overflow-hidden border border-white/10 bg-dark-surface">
              <Image
                src="/images/profile.png"
                alt="Pemilik dan pengelola AHONKA"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 460px"
              />
            </div>

            <div className="absolute bottom-0 left-0 z-20 border border-white/10 bg-dark-surface px-6 py-4 shadow-xl">
              <p className="font-headline text-xl font-bold tracking-tight text-dark-text">
                AHONKA<span className="text-accent">.</span>
              </p>
              <p className="mt-1 font-label text-[10px] uppercase tracking-wider text-dark-text/60">
                Digital Solution Studio
              </p>
            </div>
          </div>

          {/* CONTENT */}
          <div>
            <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Siapa Kami
            </span>

            <h2 className="mt-5 font-headline text-headline-lg-mobile font-bold leading-tight tracking-tight text-text-main md:text-headline-lg">
              Lebih dari Sekadar
              <span className="block">Membangun Website.</span>
            </h2>

            <p className="mt-8 font-body text-body-md leading-relaxed text-muted md:text-body-lg">
              AHONKA adalah studio solusi digital yang berfokus pada
              perancangan dan pengembangan website profesional untuk
              membantu bisnis membangun kehadiran online yang lebih kuat.
            </p>

            <p className="mt-5 font-body text-body-md leading-relaxed text-muted md:text-body-lg">
              AHONKA dimiliki dan dikelola oleh madebytrie. Dengan
              menggabungkan pendekatan desain dan pengembangan web,
              kami berupaya menghadirkan website yang tidak hanya
              menarik secara visual, tetapi juga fungsional dan sesuai
              dengan kebutuhan setiap bisnis.
            </p>

            <div className="mt-9 border-l-2 border-accent pl-5">
              <p className="font-headline text-lg font-semibold text-text-main">
                AHONKA
              </p>
              <p className="mt-1 text-sm text-muted">
                Owned and managed by madebytrie
              </p>
              <Link
                href="https://madebytrie.my.id"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-text-main transition-colors hover:text-muted"
              >
                Kunjungi madebytrie
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="w-full bg-dark-surface px-margin-mobile py-20 md:px-margin-tablet md:py-28 xl:px-margin">
        <div className="mx-auto max-w-[1280px]">
          <div className="max-w-2xl">
            <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Cara Kami Bekerja
            </span>

            <h2 className="mt-5 font-headline text-headline-lg-mobile font-bold leading-tight tracking-tight text-dark-text md:text-headline-lg">
              Pendekatan yang Berfokus pada Kebutuhan Bisnis.
            </h2>

            <p className="mt-6 text-body-md leading-relaxed text-dark-text/65">
              Kami percaya website yang baik bukan hanya tentang tampilan.
              Setiap keputusan perlu mendukung tujuan dan kebutuhan bisnis.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {approaches.map((item) => (
              <article
                key={item.number}
                className="border-t border-dark-text/20 pt-6"
              >
                <span className="font-label text-sm text-accent">
                  {item.number}
                </span>

                <h3 className="mt-6 font-headline text-xl font-bold text-dark-text">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-dark-text/65">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <Advantages />

      {/* CTA */}
      <section className="w-full px-margin-mobile py-20 md:px-margin-tablet md:py-28 xl:px-margin">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 bg-accent p-8 md:flex-row md:items-center md:p-14">
          <div className="max-w-2xl">
            <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-primary/60">
              Mari Berkolaborasi
            </span>

            <h2 className="mt-4 font-headline text-3xl font-bold leading-tight tracking-tight text-primary md:text-5xl">
              Punya Ide untuk Website Bisnis Anda?
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-primary/70 md:text-base">
              Mari diskusikan kebutuhan proyek Anda dan temukan solusi
              website yang tepat bersama AHONKA.
            </p>
          </div>

          <Link
  href="https://wa.me/6287759375123?text=Halo%20AHONKA,%20saya%20ingin%20berkonsultasi%20mengenai%20proyek%20website."
  target="_blank"
rel="noopener noreferrer"
            className="group inline-flex min-h-14 shrink-0 items-center gap-5 bg-primary px-7 py-4 text-sm font-semibold text-dark-text transition-all duration-300 hover:-translate-y-1 hover:bg-dark-surface"
          >
            Hubungi Kami
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </section>
      {/* CONTACT */}
<Contact />
    </main>
  );
}
