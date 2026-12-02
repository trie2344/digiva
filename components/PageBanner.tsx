
import Link from "next/link";

type PageBannerProps = {
  title: string;
  description: string;
  currentPage: string;
};

export default function PageBanner({
  title,
  description,
  currentPage,
}: PageBannerProps) {
  return (
    <section className="relative w-full overflow-hidden border-b border-white/10 bg-dark-surface py-14 text-dark-text sm:py-16 lg:py-20">
      {/* Decorative Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Accent Decoration */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/10 blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs"
        >
          <Link
            href="/"
            className="text-dark-text/50 transition-colors hover:text-accent"
          >
            Beranda
          </Link>

          {currentPage !== "Beranda" && (
            <>
              <span className="text-dark-text/30">/</span>
              <span className="font-medium text-accent">
                {currentPage}
              </span>
            </>
          )}
        </nav>

        {/* Page Title */}
        <div className="max-w-3xl">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs">
            AHONKA — Digital Solution Studio
          </p>

          <h1 className="font-headline text-3xl font-bold leading-tight tracking-tight text-dark-text sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-[1.9] text-dark-text/65 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
