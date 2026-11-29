
export default function Hero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-grid-pattern pb-16 pt-10 sm:pb-20 lg:pb-24 lg:pt-16">
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-margin-mobile md:px-margin-tablet xl:px-margin">

       {/* MAIN HERO */}
<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-6 xl:gap-10">

  {/* LEFT CONTENT */}
  <div className="reveal is-visible relative z-20 flex min-w-0 flex-col items-start lg:py-8">
            {/* BADGE */}
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface/90 px-4 py-2 shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-primary/30 bg-accent" />
              </span>
              <span className="text-xs font-semibold text-text-main sm:text-sm">
                Partner Digital Terpercaya untuk Pertumbuhan Bisnis Anda
              </span>
            </div>

            
{/* HEADLINE */}
<h1 className="max-w-2xl text-[2.5rem] font-extrabold leading-[1.12] tracking-[-0.045em] text-primary sm:text-5xl lg:text-[3.7rem] xl:text-[4.15rem]">
  Bangun Website Profesional untuk{" "}
  <span className="relative inline-block whitespace-nowrap">
    <span className="relative z-10">Mengembangkan</span>
    <span className="absolute bottom-1 left-0 -z-0 h-3 w-full -rotate-2 rounded-sm bg-accent sm:h-4" />
  </span>{" "}
  Bisnis Anda.
</h1>

{/* DESCRIPTION */}
<p className="mt-6 max-w-xl text-[15px] leading-[1.85] text-muted sm:text-lg sm:leading-relaxed">
  DIGIVA membantu bisnis membangun kehadiran digital melalui website yang modern, responsif, dan dirancang untuk memberikan pengalaman terbaik bagi pelanggan.
</p>

            {/* CTA */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-bold text-primary shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-accent-hover hover:shadow-lg sm:px-7 sm:text-base"
                href="https://wa.me/6281234567890?text=Halo%20DIGIVA,%20saya%20ingin%20konsultasi%20pembuatan%20website%20bisnis."
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[20px]">
                  chat
                </span>
                <span>Konsultasi Gratis via WhatsApp</span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>

              <a
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-6 py-4 text-sm font-semibold text-primary shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-white sm:text-base"
                href="#paket-harga"
              >
                <span className="material-symbols-outlined text-[20px] text-muted">
                  layers
                </span>
                <span>Eksplor Portofolio &amp; Paket</span>
              </a>
            </div>

            {/* SMALL TRUST TEXT */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base text-primary">
                  check_circle
                </span>
                Website Profesional
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base text-primary">
                  check_circle
                </span>
                Desain Responsif
              </span>
            </div>
          </div>

         {/* RIGHT VISUAL */}
<div className="reveal is-visible relative z-20 mx-auto w-full min-w-0 max-w-[460px] scale-[0.92] opacity-100 lg:mt-0">
            {/* BACKGROUND SHAPES */}
            <div className="absolute left-[15%] top-[8%] h-[75%] w-[75%] rotate-[-12deg] rounded-[3rem] bg-accent/80" />
            <div className="absolute right-0 top-[12%] h-24 w-24 rounded-full border-[18px] border-primary/5" />
            <div className="absolute bottom-[8%] left-[4%] h-20 w-20 rounded-full bg-accent/20 blur-xl" />

            {/* DECORATIVE ORBIT */}
            <div className="absolute left-[4%] top-[20%] h-[60%] w-[92%] rotate-[-20deg] rounded-[50%] border border-dashed border-primary/20" />

            {/* PAGE SPEED CARD */}
            <div className="animate-float-slow absolute -left-1 top-[8%] z-30 flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface/95 p-3 shadow-xl backdrop-blur-md sm:-left-4 sm:p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
                <span className="material-symbols-outlined text-xl">
                  speed
                </span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-muted">
                  PageSpeed Score
                </p>
                <p className="text-lg font-black leading-tight text-primary">
                  99
                </p>
              </div>
            </div>

            {/* FLOATING CODE CARD */}
            <div className="animate-float-delayed absolute -right-1 top-[17%] z-30 flex h-14 w-14 items-center justify-center rounded-2xl border border-border-subtle bg-surface shadow-xl sm:-right-3 sm:h-16 sm:w-16">
              <span className="material-symbols-outlined text-3xl text-primary">
                code
              </span>
            </div>

            {/* LAPTOP */}
            <div className="relative z-20 mx-auto w-[84%] pt-14 sm:pt-12">

              {/* SCREEN FRAME */}
              <div className="relative overflow-hidden rounded-t-[1.4rem] border-[7px] border-[#292929] bg-[#171717] shadow-2xl sm:rounded-t-[1.8rem] sm:border-[9px]">

                {/* BROWSER BAR */}
                <div className="flex h-9 items-center justify-between border-b border-white/10 bg-[#222222] px-3 sm:h-11 sm:px-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#E57373]" />
                    <span className="h-2 w-2 rounded-full bg-[#FFD54F]" />
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  </div>
                  <div className="mx-3 flex h-5 max-w-[190px] flex-1 items-center justify-center gap-1 rounded-md bg-[#333333] px-2 text-[8px] text-white/60 sm:h-6 sm:text-[9px]">
                    <span className="material-symbols-outlined text-[11px]">
                      lock
                    </span>
                    digiva.digital
                  </div>
                  <span className="material-symbols-outlined text-sm text-white/50">
                    more_horiz
                  </span>
                </div>

                {/* SCREEN CONTENT */}
                <div className="relative min-h-[245px] overflow-hidden bg-[#F5F5F0] p-4 sm:min-h-[315px] sm:p-6">

                  {/* MINI WEBSITE HEADER */}
                  <div className="flex items-center justify-between border-b border-black/10 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-md bg-accent text-xs font-black text-black">
                        D
                      </div>
                      <span className="text-[10px] font-extrabold tracking-tight text-black sm:text-xs">
                        DIGIVA
                      </span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4">
                      <span className="h-1 w-7 rounded-full bg-black/60 sm:w-10" />
                      <span className="h-1 w-7 rounded-full bg-black/20 sm:w-10" />
                      <span className="h-1 w-7 rounded-full bg-black/20 sm:w-10" />
                    </div>
                  </div>

                  {/* MINI WEBSITE HERO */}
                  <div className="grid grid-cols-[1fr_0.85fr] items-center gap-3 py-7 sm:gap-5 sm:py-9">
                    <div>
                      <div className="mb-3 h-2 w-12 rounded-full bg-accent sm:w-16" />
                      <div className="space-y-2">
                        <div className="h-4 w-full rounded-sm bg-black sm:h-5" />
                        <div className="h-4 w-[85%] rounded-sm bg-black sm:h-5" />
                        <div className="h-4 w-[65%] rounded-sm bg-accent sm:h-5" />
                      </div>
                      <div className="mt-3 h-1.5 w-[90%] rounded-full bg-black/20" />
                      <div className="mt-1.5 h-1.5 w-[70%] rounded-full bg-black/20" />
                      <div className="mt-4 h-7 w-20 rounded-full bg-black sm:h-8 sm:w-24" />
                    </div>

                    {/* ABSTRACT WEBSITE VISUAL */}
                    <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl bg-[#DADBD1]">
                      <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-accent sm:h-32 sm:w-32" />
                      <div className="absolute bottom-0 left-0 h-1/2 w-full bg-[#252525]" />
                      <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/50 bg-white/80 shadow-lg sm:h-20 sm:w-20">
                        <span className="text-4xl font-black text-primary sm:text-5xl">
                          D
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* MINI WEBSITE FOOTER */}
                  <div className="flex items-center justify-between border-t border-black/10 pt-3">
                    <div className="h-1.5 w-16 rounded-full bg-black/30" />
                    <div className="flex gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-black/30" />
                      <span className="h-1.5 w-1.5 rounded-full bg-black/30" />
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    </div>
                  </div>
                </div>
              </div>

              {/* LAPTOP BASE */}
              <div className="relative mx-auto h-4 w-[108%] -translate-x-[4%] rounded-b-[50%] bg-gradient-to-b from-[#BFC0BA] via-[#85867F] to-[#555650] shadow-xl sm:h-5">
                <div className="absolute left-1/2 top-0 h-1 w-20 -translate-x-1/2 rounded-b-lg bg-[#686963] sm:w-28" />
              </div>

              {/* LAPTOP SHADOW */}
              <div className="mx-auto mt-3 h-5 w-[85%] rounded-full bg-black/15 blur-xl" />
            </div>

            

            
            
          </div>
        </div>

        
      </div>
    </section>
  );
}
