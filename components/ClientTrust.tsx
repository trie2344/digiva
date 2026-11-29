
export default function ClientTrust() {
  return (
    <section className="w-full border-y border-border-subtle bg-surface py-14 sm:py-16">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center px-margin-mobile md:px-margin-tablet xl:px-margin">

            {/* TRUST HEADING */}
            <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-muted">
              Dipercaya oleh lebih dari 150+ Pelaku Bisnis, Brand Ternama, dan Instansi di Indonesia
            </p>

            {/* BRAND LIST */}
            <div className="grid w-full grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 md:grid-cols-6">

              <div className="flex items-center gap-2 opacity-75 transition-opacity hover:opacity-100">
                <span className="material-symbols-outlined text-[28px] text-primary">apartment</span>
                <span className="text-lg font-bold tracking-tighter text-primary">
                  NEXUS<span className="font-normal text-muted">ID</span>
                </span>
              </div>

              <div className="flex items-center gap-2 opacity-75 transition-opacity hover:opacity-100">
                <span className="material-symbols-outlined text-[28px] text-primary">local_shipping</span>
                <span className="text-lg font-bold tracking-tighter text-primary">LOGIXPRESS</span>
              </div>

              <div className="flex items-center gap-2 opacity-75 transition-opacity hover:opacity-100">
                <span className="material-symbols-outlined text-[28px] text-primary">coffee</span>
                <span className="text-lg font-bold tracking-tighter text-primary">
                  SENJA<span className="font-normal text-muted">ROAST</span>
                </span>
              </div>

              <div className="flex items-center gap-2 opacity-75 transition-opacity hover:opacity-100">
                <span className="material-symbols-outlined text-[28px] text-primary">gavel</span>
                <span className="text-lg font-bold tracking-tighter text-primary">ADVOCATS</span>
              </div>

              <div className="flex items-center gap-2 opacity-75 transition-opacity hover:opacity-100">
                <span className="material-symbols-outlined text-[28px] text-primary">account_balance</span>
                <span className="text-lg font-bold tracking-tighter text-primary">VANTAGE</span>
              </div>

              <div className="flex items-center gap-2 opacity-75 transition-opacity hover:opacity-100">
                <span className="material-symbols-outlined text-[28px] text-primary">shopping_bag</span>
                <span className="text-lg font-bold tracking-tighter text-primary">MODASTORE</span>
              </div>

            </div>

        {/* GLOBAL CARD */}
        <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-main px-4 py-2 shadow-sm">
          <span className="material-symbols-outlined text-xl text-primary">
            public
          </span>
          <span className="text-xs font-bold text-primary">
            Digital Business
          </span>
        </div>

        {/* STATISTICS */}
        <div className="mt-10 grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">

          <div className="flex flex-col items-center rounded-2xl border border-border-subtle bg-bg-main p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 sm:p-6">
            <span className="text-3xl font-black leading-none text-primary sm:text-4xl lg:text-5xl">
              150+
            </span>
            <span className="mt-2.5 text-xs font-bold text-primary sm:text-sm">
              Proyek Website Sukses
            </span>
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-border-subtle bg-bg-main p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 sm:p-6">
            <span className="text-3xl font-black leading-none text-primary sm:text-4xl lg:text-5xl">
              98%
            </span>
            <span className="mt-2.5 text-xs font-bold text-primary sm:text-sm">
              Kepuasan Klien
            </span>
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-border-subtle bg-bg-main p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 sm:p-6">
            <span className="text-3xl font-black leading-none text-primary sm:text-4xl lg:text-5xl">
              5+
            </span>
            <span className="mt-2.5 text-xs font-bold text-primary sm:text-sm">
              Tahun Pengalaman
            </span>
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-border-subtle bg-bg-main p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 sm:p-6">
            <span className="text-3xl font-black leading-none text-primary sm:text-4xl lg:text-5xl">
              24/7
            </span>
            <span className="mt-2.5 text-xs font-bold text-primary sm:text-sm">
              Dukungan Teknis
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
