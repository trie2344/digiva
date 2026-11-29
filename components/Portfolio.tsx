
"use client";

import { useState } from "react";

const projects = [
  {
    category: "corporate",
    label: "Corporate & Legal",
    metric: "+180% Inbound Leads",
    metricIcon: "trending_up",
    title: "Nirwana Partners Law Office — Modern Corporate Revamp",
    description:
      "Pembaruan menyeluruh sistem profil firma hukum terkemuka di Jakarta. Dilengkapi modul konsultasi jadwal terintegrasi dan optimasi SEO kata kunci legal.",
    tech: "Tech: Next.js • Tailwind • Vercel",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAfn7XKYlfKqNVyyMiT-kOHz1tB4ULRgECzqMCkZlRJ61dzB8WaQHK-MTOUfQhxexJame06Iy5HiJ00ymcaGSR0qlWpgNRX2KNMp8Q9jAYbhMkV7Q057VCaFBJ8lnJf2xe2-fZ7hiXPEtZV79fkpqNeRWbtiDxdeCyPCKioIEwSUz7wnFQb3gpsUFvSr_ZGkAlEbTBdQT-pzJwNTiusErUDbrU6RWn1QO1aWSOm2v0",
    alt: "Modern corporate law firm website showcasing dark sleek aesthetic",
  },
  {
    category: "ecommerce",
    label: "E-Commerce Storefront",
    metric: "+240% GMV Bulanan",
    metricIcon: "payments",
    title: "Arunika Coffee Roastery — Direct-to-Consumer Store",
    description:
      "Membangun website e-commerce dengan integrasi payment gateway QRIS otomatis dan kalkulasi tarif kurir instan se-Indonesia untuk brand kopi artisan.",
    tech: "Tech: WooCommerce • Midtrans • RajaOngkir",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBqKJE3Y8MQWY4tl-X48gPHcmuUR8zwTfoDklYpxfcWF5xN1wiGhN9X268oh5j0unMnZN7kaz9cgswc7yJgJWYfhe6ucX2MbQVokFdynzGh8XRoDjlxCpXXOFs0i2xSacdfcjS7-So6OAHBkopLfQUWY3y5k7fHJz9cvbKONiZaRT21Ixpd3nkeovDipGZldUTtYdPFeeNpjIRcGQkUrzjteJgTvUqfKXiJGDUKP60",
    alt: "High converting artisan coffee e-commerce store",
  },
  {
    category: "landing",
    label: "Landing Page Ads",
    metric: "0.8s Speed Index",
    metricIcon: "speed",
    title: "OmniCloud SaaS — High Impact Ad Campaign Page",
    description:
      "Landing page bertarget tinggi untuk kampanye Google Search Ads dengan fokus konversi pendaftaran free trial bagi platform manajemen cloud di Asia Tenggara.",
    tech: "Tech: Astro • Tailwind • GA4 Pixel",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBlHCCwMVke7qfczPra76Np5gamw7DSp_8m9ypmgZ_dB1QbA5KmDjEPMnhb_nXwc2eLi64WiOAvRefzfVpzSQrVuJ-usJnsfGnR5jBciAOrGlD0ZYsyayDrdsozCKREfbIqCPip-0NWjNKmLLaE-8SVaYePkODaxiYvOyHZW9iC6Ejb8l-wnh7WgUKdoxXp73Psqf-wS_ps73nO2mljm3rADYFAEEPRKinHwTFSCYg",
    alt: "High converting tech software landing page",
  },
  {
    category: "custom",
    label: "Custom Web Application",
    metric: "99.9% Uptime",
    metricIcon: "schedule",
    title: "TraxiLogistix — B2B Fleet Management Portal",
    description:
      "Pengembangan platform custom tracking armada truk dan kalkulasi biaya operasional terpusat dengan integrasi GPS hardware realtime dan multi-user access.",
    tech: "Tech: Laravel 11 • React • PostgreSQL",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAMZ8AIpOhE24QD3ux_s3f-KpvKB0VGCf3Mig1PKr7dGbt-2nUEkCu_5exnYIa2xMJBPMyvaXuX5wqJDvAaTy5BbSMrCdW86CTgbuDStxVLRLRhIr4jAe9nqY4ZmWOjkfgyib8pDmXhrEM-wOkQhYtkClTQewJ4XS5wq0Js4Zy5-9tJXU2VxSYMBE6sO4ox4Das4SuO7yn0doGUZ2liH17dGLsc-zhOcF5xrTL79yo",
    alt: "Clean logistics dashboard portal",
  },
];

const filters = [
  { label: "Semua", value: "all" },
  { label: "Corporate", value: "corporate" },
  { label: "E-Commerce", value: "ecommerce" },
  { label: "Landing Page", value: "landing" },
  { label: "Custom Web", value: "custom" },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      className="w-full py-20 lg:py-28 relative bg-surface"
      id="portofolio"
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-main border border-border-subtle text-primary font-semibold text-xs mb-3 shadow-xs">
              <span className="material-symbols-outlined text-[16px]">
                rocket_launch
              </span>
              Karya Pilihan Kami
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-primary font-extrabold tracking-tight">
              Studi Kasus &amp; Hasil Nyata
            </h2>

            <p className="mt-2 text-sm sm:text-base text-muted max-w-xl leading-relaxed">
              Lihat bagaimana kami merevolusi website brand lokal Indonesia
              dari sekadar tampilan menjadi mesin pencetak pertumbuhan bisnis.
            </p>
          </div>

          <div
            id="portfolio-filters"
            className="flex flex-wrap items-center gap-2"
          >
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm transition-all ${
                  activeFilter === filter.value
                    ? "bg-primary text-dark-text font-bold shadow-sm"
                    : "bg-bg-main border border-border-subtle text-muted hover:text-primary hover:bg-surface font-semibold"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id="portfolio-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter"
        >
          {visibleProjects.map((project) => (
            <article
              key={project.category}
              data-category={project.category}
              className="rounded-2xl overflow-hidden bg-bg-main border border-border-subtle shadow-sm hover:shadow-lg hover:border-primary/40 transition-all duration-300 group"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-bg-main">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={project.alt}
                  src={project.image}
                />

                <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-surface/95 backdrop-blur-md text-xs font-bold text-primary shadow-sm">
                  {project.label}
                </div>

                <div
                  className={`absolute bottom-4 right-4 px-3 py-1.5 rounded-xl font-bold text-xs shadow-md flex items-center gap-1.5 ${
                    project.category === "custom"
                      ? "bg-surface text-primary border border-border-subtle"
                      : "bg-accent text-primary"
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {project.metricIcon}
                  </span>
                  <span>{project.metric}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-black transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-muted mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border-subtle gap-3">
                  <span className="text-xs text-muted font-mono">
                    {project.tech}
                  </span>

                  <a
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-primary hover:underline shrink-0"
                    href="#kontak"
                  >
                    <span>Lihat Studi Kasus</span>
                    <span className="material-symbols-outlined text-[16px]">
                      chevron_right
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
