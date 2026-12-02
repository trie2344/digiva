import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-bg-main py-16 sm:py-20 lg:py-24 xl:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8 xl:gap-10">

          {/* LEFT CONTENT */}
          <div className="relative z-10 flex flex-col items-start lg:col-span-7">

            {/* EYEBROW */}
            <div className="mb-7 inline-flex items-center gap-3 border border-border-subtle bg-surface px-3.5 py-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-60" />
                <span className="relative h-2 w-2 bg-accent" />
              </span>

              <span className="font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-text-main sm:text-xs">
                Digital Solution Studio
              </span>
            </div>

            {/* HEADLINE */}
            <h1 className="max-w-none font-headline text-[2.75rem] font-bold leading-[1.04] tracking-[-0.055em] text-primary sm:text-5xl lg:text-[3.75rem] xl:text-[4.35rem]">
              Website yang Membuat Bisnis Anda{" "}
              <span className="relative inline">
                Lebih Dipercaya
                <span className="absolute -bottom-1 left-0 -z-0 h-[5px] w-full bg-accent sm:h-2" />
              </span>{" "}
              dan Mudah Ditemukan.
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-7 w-full max-w-2xl text-sm leading-[1.9] text-muted sm:text-base lg:text-[17px]">
              Kami membantu bisnis membangun website profesional yang memperkuat citra brand, menampilkan keunggulan bisnis, dan memudahkan calon pelanggan mengenal serta memilih layanan Anda.
            </p>

            {/* CTA */}
            <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link href="/kontak" className="group inline-flex min-h-14 items-center justify-center gap-4 bg-primary px-7 py-4 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:bg-accent hover:text-primary sm:text-sm">
  <span>Konsultasikan Proyek Anda</span>
  <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-1">
    arrow_forward
  </span>
</Link>

              <Link href="/portofolio" className="group inline-flex min-h-14 items-center justify-center gap-3 border border-border-subtle bg-surface px-6 py-4 text-xs font-semibold uppercase tracking-[0.1em] text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white sm:text-sm">
  <span>Lihat Proyek Kami</span>
  <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-y-1">
    arrow_downward
  </span>
</Link>
            </div>

            {/* MICROCOPY */}
            <div className="mt-8 flex max-w-lg items-center gap-3 border-t border-border-subtle pt-5">
              <span className="material-symbols-outlined mt-0.5 text-lg text-muted">
                verified
              </span>

              <p className="text-[10px] font-medium leading-relaxed tracking-wide text-muted sm:text-xs">
                Desain Sesuai Identitas Bisnis
                <span className="mx-2 text-accent">/</span>
                Responsif
                <span className="mx-2 text-accent">/</span>
                Dibangun Sesuai Kebutuhan
              </p>
            </div>
          </div>

          {/* RIGHT VISUAL SHOWCASE */}
          <div className="relative mt-2 lg:col-span-5 lg:mt-0">

            {/* DECORATIVE BACKGROUND */}
            <div className="absolute -right-3 -top-3 hidden h-full w-full border border-border-subtle sm:block" />

            <div className="absolute -bottom-5 -left-5 hidden h-28 w-28 bg-accent sm:block" />

            {/* BROWSER WINDOW */}
            <div className="relative z-10 border border-border-subtle bg-surface shadow-[0_18px_55px_rgba(0,0,0,0.07)]">

              {/* BROWSER BAR */}
              <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-bg-main px-3 py-3.5 sm:px-5">

                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E6A39A]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E8CA79]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#A8C79B]" />
                </div>

                <div className="flex min-w-0 flex-1 justify-center">
                  <div className="flex w-full max-w-[230px] items-center justify-center gap-2 border border-border-subtle bg-surface px-2 py-1.5">
                    <span className="material-symbols-outlined text-[11px] text-muted">
                      lock
                    </span>
                    <span className="truncate font-mono text-[8px] tracking-wide text-muted sm:text-[9px]">
                      preview.digiva.id
                    </span>
                  </div>
                </div>

                <span className="material-symbols-outlined shrink-0 text-base text-muted">
                  more_horiz
                </span>
              </div>

              {/* PREVIEW BODY */}
              <div className="p-4 sm:p-6 md:p-8">

                {/* PROJECT HEADER */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-5">

                  <div>
                    <span className="font-headline text-xl font-bold uppercase tracking-[-0.06em] text-primary sm:text-2xl">
                      ARKANA
                    </span>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.15em] text-muted sm:text-[9px]">
                      Architecture & Interior
                    </p>
                  </div>

                  <span className="border border-border-subtle px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-wider text-muted sm:text-[9px]">
                    Website Concept
                  </span>
                </div>

                {/* WEBSITE MOCKUP */}
                <div className="grid grid-cols-12 items-center gap-3 sm:gap-5">

                  {/* TEXT CONTENT */}
                  <div className="col-span-7 py-2">

                    <span className="mb-4 inline-block font-mono text-[8px] uppercase tracking-[0.15em] text-muted sm:text-[10px]">
                      01 / Selected Spaces
                    </span>

                    <h2 className="font-headline text-lg font-semibold leading-[1.15] tracking-[-0.04em] text-primary sm:text-2xl md:text-[2rem]">
                      Spatial Harmony &amp; Modern Objects.
                    </h2>

                    <p className="mt-3 max-w-[230px] text-[9px] leading-[1.8] text-muted sm:text-xs">
                      Eksplorasi ruang dan arsitektur melalui pendekatan desain yang minimalis, berkarakter, dan fungsional.
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 border-b border-primary pb-1">
                      <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-primary sm:text-[9px]">
                        Explore Collection
                      </span>
                      <span className="material-symbols-outlined text-xs text-primary">
                        arrow_outward
                      </span>
                    </div>
                  </div>

                  {/* IMAGE */}
                  <div className="relative col-span-5 aspect-[4/5] overflow-hidden bg-bg-main">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmKS5H7mn0X2Wy3NQN0RhRYpVmlR47fRT3jHZaBlochBZHzLWugv7eRqG6OSa709YoGCfwbcNTS6y-PCKSaaVTBkFcRtWTs0PWPfaUolK6ah108ZKk7ZYeBSjPyRAbffQTTusNukpmm_KEgGm7WVUtcs2AYvv8_Z6qqZIAxyx_F15z0kGdsIzf8iPpKioKjLXxGQJ5J96W8rCc1rRqMXZCIWyFbh9Bj5LyzdrKKLap"
                      alt="Inspirasi visual desain interior ARKANA"
                      className="h-full w-full object-cover grayscale-[35%] transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                {/* PREVIEW FOOTER */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">

                  <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted sm:text-[9px]">
                    Digital Experience
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-accent" />
                    <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-primary sm:text-[9px]">
                      Design / Develop / Deliver
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* BOTTOM CORNER MARKER */}
            <div className="absolute -bottom-8 right-0 hidden items-center gap-3 sm:flex">
              <span className="h-px w-10 bg-border-subtle" />
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                AHONKA / 2026
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM EDITORIAL LINE */}
        <div className="mt-20 hidden items-center justify-between border-t border-border-subtle pt-5 lg:flex">
          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
            Digital Solutions for Better Business
          </span>

          <Link href="/layanan" className="group inline-flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.15em] text-muted transition-colors hover:text-primary">
  Explore Our Services
  <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-y-1">
    arrow_downward
  </span>
</Link>
        </div>

      </div>
    </section>
  );
}
