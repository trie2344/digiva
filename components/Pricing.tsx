
const packages = [
  {
    category: "Landing Page",
    audience: "UMKM & Promo Iklan",
    name: "Starter Promo",
    description:
      "Solusi gesit dan efektif untuk kampanye iklan TikTok, Google, atau Instagram.",
    price: "1.850.000",
    note: "Sekali bayar, tanpa biaya langganan bulanan",
    features: [
      "1 Halaman Panjang Fokus Konversi (Up to 7 Seksi)",
      "Gratis Domain (.com) & Hosting Cepat 1 Tahun",
      "Direct Tombol Call-to-Action WhatsApp",
      "Pemasangan Meta Pixel & Google Tag Manager",
      "Estimasi Pengerjaan: 3 - 5 Hari Kerja",
    ],
    button: "Pilih Paket Starter",
    message: "Paket Starter Promo",
    featured: false,
  },
  {
    category: "Company Profile",
    audience: "Bisnis & Corporate",
    name: "Business Pro",
    description:
      "Fondasi kredibilitas komprehensif bagi perusahaan yang ingin membangun branding solid.",
    price: "3.950.000",
    note: "Pilihan utama 70% klien kami",
    features: [
      "Hingga 5 - 8 Halaman Navigasi Lengkap",
      "Gratis Domain Bisnis & Cloud Hosting Premium 1 Tahun",
      "Email Perusahaan Resmi (nama@perusahaan.com)",
      "CMS WordPress Elementor Pro (Kelola Mandiri)",
      "Optimasi SEO Dasar & Pendaftaran Google Search Console",
      "Estimasi Pengerjaan: 7 - 10 Hari Kerja",
    ],
    button: "Pilih Paket Business Pro",
    message: "Paket Business Pro",
    featured: true,
  },
  {
    category: "Enterprise",
    audience: "Toko Online / Custom",
    name: "E-Commerce & Scale",
    description:
      "Solusi lengkap penjualan produk langsung dengan sistem otomatis dan dashboard lengkap.",
    price: "7.450.000",
    note: "Kapasitas produk tak terbatas",
    features: [
      "Katalog Produk, Filter, Cart & Checkout Mandiri",
      "Integrasi Payment Gateway Otomatis (QRIS / VA / CC)",
      "Kalkulasi Ongkir Otomatis Kurir Lokal se-Indonesia",
      "Notifikasi Otomatis Pesanan via WhatsApp",
      "Estimasi Pengerjaan: 14 - 21 Hari Kerja",
    ],
    button: "Pilih Paket E-Commerce",
    message: "Paket E-Commerce",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section
      className="w-full py-20 lg:py-28 relative bg-surface"
      id="paket-harga"
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-main border border-border-subtle text-primary font-semibold text-xs mb-3 shadow-xs">
            <span className="material-symbols-outlined text-[16px]">
              price_change
            </span>
            Investasi Transparan
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl text-primary font-extrabold tracking-tight">
            Pilihan Paket Sesuai Skala Bisnis Anda
          </h2>

          <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
            Semua paket telah mencakup domain, cloud hosting berkecepatan
            tinggi, SSL gratis, dan desain responsif mobile.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter items-stretch">
          {packages.map((item) => (
            <div
              key={item.name}
              className={
                item.featured
                  ? "flex flex-col justify-between p-8 rounded-3xl bg-surface border-2 border-primary shadow-xl relative lg:-mt-4 lg:mb-4"
                  : "flex flex-col justify-between p-8 rounded-3xl bg-bg-main/60 border border-border-subtle shadow-sm hover:border-primary/40 hover:bg-surface transition-all"
              }
            >
              {item.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-accent text-primary font-extrabold text-xs uppercase tracking-wider shadow-sm border border-primary/20">
                  Paling Populer & Best Value
                </div>
              )}

              <div>
                <div
                  className={`flex items-center justify-between mb-4 ${
                    item.featured ? "mt-2" : ""
                  }`}
                >
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      item.featured
                        ? "bg-bg-main text-primary"
                        : "bg-surface border border-border-subtle text-muted"
                    }`}
                  >
                    {item.category}
                  </span>

                  <span
                    className={`text-xs ${
                      item.featured
                        ? "text-primary font-bold"
                        : "text-muted font-medium"
                    }`}
                  >
                    {item.audience}
                  </span>
                </div>

                <h3
                  className={`text-xl sm:text-2xl text-primary ${
                    item.featured ? "font-black" : "font-bold"
                  }`}
                >
                  {item.name}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-muted">
                  {item.description}
                </p>

                <div className="my-6">
                  <span className="text-xs text-muted block">
                    Mulai dari
                  </span>

                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-sm font-semibold text-primary">
                      Rp
                    </span>
                    <span className="text-3xl lg:text-4xl text-primary font-black tracking-tight">
                      {item.price}
                    </span>
                  </div>

                  {item.featured ? (
                    <span className="text-xs font-bold text-primary mt-1.5 inline-block bg-accent/50 px-2.5 py-0.5 rounded-md">
                      {item.note}
                    </span>
                  ) : (
                    <span className="text-xs text-muted font-medium mt-1 block">
                      {item.note}
                    </span>
                  )}
                </div>

                <div
                  className={`space-y-3 pt-6 border-t border-border-subtle text-xs sm:text-sm ${
                    item.featured ? "text-text-main" : "text-muted"
                  }`}
                >
                  {item.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2"
                    >
                      <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span className={item.featured ? "font-medium" : ""}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                className={`mt-8 w-full px-4 rounded-xl text-center transition-all ${
                  item.featured
                    ? "py-4 bg-accent hover:bg-accent-hover text-primary font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg"
                    : "py-3.5 bg-surface border border-border-subtle hover:bg-primary hover:text-dark-text text-primary font-bold text-sm"
                }`}
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                  `Halo DIGIVA, saya tertarik dengan ${item.message}.`
                )}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                {item.button}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
