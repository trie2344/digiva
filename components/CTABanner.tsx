
export default function CTABanner() {
  return (
    <section
      id="cta-banner"
      className="w-full border-t border-border-subtle/40 bg-surface py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        <div className="relative overflow-hidden border border-white/10 bg-dark-surface px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Decorative Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/10 blur-[100px]" />

          <div className="relative z-10 max-w-3xl">
            <div className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Mari Mulai Proyek Anda
            </div>

            <h2 className="font-headline text-3xl font-semibold leading-tight tracking-tight text-dark-text sm:text-4xl lg:text-5xl">
              Punya Ide untuk Website Bisnis Anda?
              <span className="text-accent">
                {" "}
                Mari Wujudkan Bersama.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-dark-text/75 sm:text-base">
              Ceritakan kebutuhan dan tujuan bisnis Anda. Kami siap berdiskusi
              untuk menemukan solusi website yang tepat, terarah, dan sesuai
              dengan kebutuhan proyek Anda.
            </p>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
              <a
                href="https://wa.me/6287759375123?text=Halo%20AHONKA,%20saya%20ingin%20berkonsultasi%20tentang%20website."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 items-center justify-center gap-3 bg-accent px-7 py-4 text-sm font-bold text-primary transition-colors hover:bg-accent-hover sm:text-base"
              >
                Konsultasikan Proyek Anda

                <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>

              <span className="text-xs leading-relaxed text-dark-text/60 sm:text-sm">
                Diskusikan ide, kebutuhan, dan ruang lingkup proyek Anda.
              </span>
            </div>

            <div className="mt-10 border-t border-white/15 pt-6">
              <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs text-dark-text/70">
                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-accent">
                    check_circle
                  </span>
                  Desain Sesuai Kebutuhan
                </span>

                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-accent">
                    check_circle
                  </span>
                  Responsif di Berbagai Perangkat
                </span>

                <span className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-accent">
                    check_circle
                  </span>
                  Komunikasi Langsung
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
