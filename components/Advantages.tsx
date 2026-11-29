
const advantages = [
  {
    icon: "ads_click",
    title: "High Conversion Architecture",
    description: "Optimalisasi CRO & CTA",
  },
  {
    icon: "speed",
    title: "Lightning Fast & SEO Ready",
    description: "Skor Google PageSpeed 90+",
  },
  {
    icon: "devices",
    title: "100% Mobile Responsive",
    description: "Tested di 20+ Dimensi Device",
  },
  {
    icon: "verified_user",
    title: "Garansi & Edukasi Penuh",
    description: "30 Hari Dukungan Teknis Penuh",
  },
];

export default function Advantages() {
  return (
    <section id="keunggulan" className="w-full py-20 lg:py-28 bg-bg-main">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-muted">
            Mengapa Memilih Kami
          </span>

          <h2 className="mt-3 text-3xl lg:text-4xl font-extrabold tracking-tight text-primary">
            Keunggulan yang Membawa Bisnis Anda Lebih Jauh
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item) => (
            <article
              key={item.title}
              className="p-6 bg-surface border border-border-subtle rounded-2xl"
            >
              <span className="material-symbols-outlined text-3xl text-primary">
                {item.icon}
              </span>

              <h3 className="mt-6 text-lg font-bold text-primary">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
