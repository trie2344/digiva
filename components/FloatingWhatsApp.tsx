
export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/6287759375123?text=Halo%20AHONKA,%20saya%20ingin%20berdiskusi%20tentang%20pembuatan%20website."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi AHONKA melalui WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center gap-3 border border-white/15 bg-primary px-4 py-3 text-dark-text shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-2xl sm:bottom-7 sm:right-7 sm:px-5"
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-40" />
        <span className="relative inline-flex h-2.5 w-2.5 bg-accent" />
      </span>

      <span className="material-symbols-outlined text-xl text-accent">
        chat
      </span>

      <span className="text-xs font-bold tracking-wide sm:text-sm">
        Chat AHONKA
      </span>

      <span className="material-symbols-outlined text-base text-dark-text/60 transition-transform group-hover:translate-x-1 group-hover:text-accent">
        arrow_forward
      </span>
    </a>
  );
}
