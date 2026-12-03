
export default function PricingHero() {
  return (
    <section className="w-full bg-bg-main pt-16 pb-16 md:pt-24 md:pb-20">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-gutter px-gutter-mobile md:px-margin-tablet lg:grid-cols-12 lg:px-margin">
        <div className="space-y-5 lg:col-span-7">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Investasi Website
          </div>

          <h1 className="max-w-3xl font-headline text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Website Profesional untuk Masa Depan Bisnis Anda.
          </h1>
        </div>

        <div className="flex flex-col justify-end gap-6 lg:col-span-5">
          <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Temukan paket pengembangan website yang sesuai dengan kebutuhan
            bisnis Anda. Investasi yang tepat untuk membangun kepercayaan,
            memperkuat identitas, dan mengembangkan bisnis secara digital.
          </p>

          <a
            href="#paket-harga"
            className="inline-flex w-fit items-center gap-3 border-b border-primary pb-2 text-sm font-semibold text-primary transition-colors hover:border-secondary hover:text-secondary"
          >
            Lihat Pilihan Paket
            <span className="material-symbols-outlined text-lg">
              arrow_downward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
