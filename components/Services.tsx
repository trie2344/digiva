
const services = [
  {
    icon: "palette",
    tag: "UI/UX & Branding",
    title: "Professional Website Design",
    description:
      "Desain visual berkelas dunia yang diriset khusus sesuai profil target audiens brand Anda. Estetika modern, hierarki informatif, dan kenyamanan pengguna maksimal.",
    features: [
      "Figma Prototype & Design System",
      "User Journey Mapping & Wireframe",
      "Revisi Terarah hingga Approval",
    ],
  },
  {
    icon: "dashboard_customize",
    tag: "CMS & Flexible",
    title: "WordPress & Elementor Dev",
    description:
      "Solusi ideal bagi perusahaan yang menginginkan kemudahan update konten mandiri secara visual (drag-and-drop) tanpa ketergantungan programmer terus-menerus.",
    features: [
      "Elementor Pro License Included",
      "Pelatihan Admin CMS 1-on-1",
      "Konfigurasi Keamanan & Anti-Spam",
    ],
  },
  {
    icon: "code",
    tag: "Next.js / Laravel",
    title: "Custom Web Development",
    description:
      "Pengembangan website dan aplikasi berbasis web dengan arsitektur skalabel modern. Sangat pas untuk alur bisnis rumit, integrasi API, database spesifik, dan SaaS.",
    features: [
      "Clean Code & Skalabilitas Enterprise",
      "Integrasi RESTful API & 3rd Party",
      "Keamanan Data & Role Management",
    ],
  },
  {
    icon: "bolt",
    tag: "High Conversion",
    title: "Landing Page Konversi Tinggi",
    description:
      "Dirancang khusus untuk kampanye iklan Google Ads, TikTok Ads, dan Meta Ads. Copywriting persuasif, loading di bawah 1.5 detik, dan form yang meminimalisir churn.",
    features: [
      "Optimasi A/B Test Friendly",
      "Direct WhatsApp Lead Routing",
      "Tracking Pixel & Google Analytics 4",
    ],
  },
  {
    icon: "storefront",
    tag: "Payment & Courier Ready",
    title: "E-Commerce Storefront",
    description:
      "Toko online mandiri yang terhubung otomatis dengan sistem pembayaran Indonesia (QRIS, VA Bank, GoPay) serta kurir pengiriman terlengkap dengan ongkir otomatis.",
    features: [
      "Midtrans / Xendit / Tripay Integration",
      "Hitung Ongkir JNE, J&T, SiCepat Otomatis",
      "Manajemen Stok & Notifikasi WhatsApp",
    ],
  },
  {
    icon: "autorenew",
    tag: "Revamp & Speed Boost",
    title: "Website Redesign & Revamp",
    description:
      "Website Anda terasa lambat, kuno, dan sepi pelanggan? Kami audit menyeluruh dan rombak total menjadi website modern yang kredibel dan siap bersaing di era digital.",
    features: [
      "Audit UX & Rekomendasi Konversi",
      "Pemulihan Kecepatan Skor 90+",
      "Migrasi Konten Aman Tanpa Hilang SEO",
    ],
  },
];

export default function Services() {
  return (
    <section
      className="w-full py-20 lg:py-28 relative bg-surface"
      id="layanan"
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 reveal">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-main border border-border-subtle text-primary font-semibold text-xs mb-3 shadow-xs">
              <span className="material-symbols-outlined text-[16px] text-primary">
                widgets
              </span>
              Solusi Menyeluruh
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-primary font-extrabold tracking-tight">
              Layanan Pengembangan Web Terintegrasi
            </h2>

            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              Setiap bisnis memiliki keunikan. Kami menyediakan spektrum solusi
              mulai dari website instan WordPress hingga arsitektur custom
              berskala enterprise.
            </p>
          </div>

          <a
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline transition-colors group"
            href="#kontak"
          >
            <span>Kebutuhan khusus di luar paket?</span>
            <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter reveal">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex flex-col justify-between p-space-lg rounded-2xl bg-bg-main border border-border-subtle shadow-sm hover:shadow-md hover:border-primary/40 hover:-translate-y-1.5 transition-all duration-300 group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-surface border border-border-subtle flex items-center justify-center text-primary mb-6 group-hover:bg-accent group-hover:border-primary/20 transition-colors">
                  <span className="material-symbols-outlined text-[26px]">
                    {service.icon}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md bg-surface border border-border-subtle text-muted font-semibold text-xs">
                    {service.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-primary mb-3">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-muted mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="flex flex-col gap-2.5 text-xs text-muted mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[16px]">
                        check_circle
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary group-hover:text-black transition-colors pt-4 border-t border-border-subtle"
                href="#kontak"
              >
                <span>Pelajari Layanan</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
