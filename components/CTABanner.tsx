
export default function CTABanner() {
  return (
    <section
      id="cta-banner"
      className="relative w-full overflow-hidden bg-surface py-20 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-dark-surface p-8 shadow-2xl md:p-16">
          {/* Decorative Accent ambient light */}
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-accent/15 blur-[100px]" />
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/5 blur-[80px]" />

          <div className="relative z-10 max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-accent">
              <span className="h-2 w-2 animate-ping rounded-full bg-accent" />
              Siap Mengakselerasi Bisnis Anda?
            </div>

            <h2 className="text-2xl leading-tight font-black tracking-tight text-dark-text sm:text-3xl lg:text-4xl">
              Ubah Pengunjung Website Menjadi Pelanggan Loyal Sekarang
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-dark-text/80 sm:text-base">
              Diskusikan visi, kendala, atau proyek website bisnis Anda bersama
              konsultan senior DIGIVA. Kami siap memberikan masukan strategi
              &amp; estimasi biaya transparan tanpa komitmen awal.
            </p>

            <div className="mt-8 flex flex-col items-center gap-space-md sm:flex-row">
              <a
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-sm font-black text-primary shadow-lg transition-all hover:-translate-y-0.5 hover:bg-accent-hover sm:w-auto sm:text-base"
                href="https://wa.me/6281234567890?text=Halo%20DIGIVA,%20saya%20ingin%20jadwalkan%20sesi%20konsultasi%20gratis%20website."
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[22px]">
                  forum
                </span>
                <span>Mulai Konsultasi Gratis Sekarang</span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>

              <div className="flex items-center gap-2 text-xs font-semibold text-dark-text/80 sm:text-sm">
                <span className="material-symbols-outlined text-[20px] text-accent">
                  bolt
                </span>
                <span>Respon Cepat Tim Teknis &lt; 15 Menit</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/10 pt-8 text-xs text-dark-text/75">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-accent">
                  verified_user
                </span>
                <span>Garansi 30 Hari Bebas Bug</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-accent">
                  handshake
                </span>
                <span>Perjanjian Kerjasama (SLA) Resmi</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-accent">
                  receipt_long
                </span>
                <span>Faktur Pajak &amp; Invoice Bisnis</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
