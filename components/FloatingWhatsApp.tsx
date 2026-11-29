
export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/6281234567890?text=Halo%20DIGIVA,%20saya%20ingin%20konsultasi%20pembuatan%20website."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp DIGIVA"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full border border-white/15 bg-primary px-4 py-3 text-dark-text shadow-xl transition-transform hover:scale-105"
    >
      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent" />

      <span className="material-symbols-outlined text-[20px] text-accent">
        chat
      </span>

      <span className="hidden text-xs font-bold tracking-wide sm:inline">
        Chat Konsultan
      </span>
    </a>
  );
}
