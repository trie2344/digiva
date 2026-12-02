
import Image from "next/image";
import Link from "next/link";

export default function AboutUs() {
  return (
    <section
      id="tentang-kami"
      className="relative w-full overflow-hidden bg-surface px-6 py-24 md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2 lg:gap-24">

        
{/* PROFILE IMAGE */}
<div className="relative mx-auto w-full max-w-[460px] px-3 pb-8">
  {/* DARK BACKGROUND */}
  <div className="absolute inset-0 right-8 bottom-8 bg-dark-surface" />

  {/* LIME ACCENT */}
  <div className="absolute -right-1 top-8 h-28 w-28 bg-accent" />

  {/* IMAGE FRAME */}
  <div className="relative z-10 aspect-[4/5] overflow-hidden border border-white/10 bg-dark-surface">
    <Image
      src="/images/profile.png"
      alt="Profil di balik AHONKA"
      fill
      className="object-cover transition-transform duration-700 hover:scale-105"
      sizes="(max-width: 768px) 100vw, 460px"
    />
  </div>

  {/* STUDIO LABEL */}
  <div className="absolute bottom-0 left-0 z-20 border border-white/10 bg-dark-surface px-6 py-4 shadow-xl">
    <p className="font-headline text-xl font-bold tracking-tight text-dark-text">
      AHONKA<span className="text-accent">.</span>
    </p>
    <p className="mt-1 font-label text-[10px] uppercase tracking-wider text-white/50">
      Digital Solution Studio
    </p>
  </div>

  {/* DECORATIVE INDEX */}
  {/* <span className="absolute -bottom-1 right-4 z-20 font-label text-[10px] tracking-widest text-muted">
    01 / ABOUT
  </span> */}
</div>


        {/* CONTENT */}
        <div>
          <div className="mb-7 flex items-center gap-3">
            {/* <span className="h-px w-10 bg-accent" /> */}
            <span className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Tentang Kami
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile font-bold leading-tight tracking-tight text-text-main md:text-headline-lg">
  Membangun Kehadiran Digital yang Bermakna.
  
</h2>

          <p className="mt-8 max-w-xl font-body text-body-md leading-relaxed text-muted md:text-body-lg">
            AHONKA adalah studio solusi digital yang berfokus pada
            pengembangan website profesional untuk membantu bisnis
            membangun kehadiran online yang lebih kuat.
          </p>

          <p className="mt-4 max-w-xl font-body text-body-md leading-relaxed text-muted md:text-body-lg">
            Melalui perpaduan strategi, desain, dan teknologi, kami
            menghadirkan solusi website yang tidak hanya menarik secara
            visual, tetapi juga fungsional dan sesuai kebutuhan bisnis.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="https://madebytrie.my.id"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center gap-5 bg-primary px-7 py-4 font-body text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-primary"
            >
              Kunjungi Website
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>

            <span className="font-label text-[10px] uppercase tracking-wider text-muted">
              Design / Development / Digital
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
