
"use client";

import { useState } from "react";
import Link from "next/link";

const projects = [
  {
    category: "corporate",
    label: "Company Profile",
    number: "01",
    title: "Corporate Website",
    description:
      "Konsep website profesional untuk memperkenalkan identitas, layanan, dan kredibilitas sebuah bisnis.",
    tech: "Website Design · Responsive Layout",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    alt: "Konsep desain website perusahaan dengan interior kantor modern",
  },
  {
    category: "ecommerce",
    label: "E-Commerce",
    number: "02",
    title: "Online Store",
    description:
      "Konsep toko online dengan tampilan produk yang terstruktur dan pengalaman belanja yang nyaman.",
    tech: "E-Commerce · Product Showcase",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
    alt: "Konsep visual toko online dan retail modern",
  },
  {
    category: "landing",
    label: "Landing Page",
    number: "03",
    title: "Digital Campaign Page",
    description:
      "Konsep landing page yang menyampaikan pesan utama bisnis secara jelas dengan alur informasi yang terarah.",
    tech: "Landing Page · Conversion-Focused Design",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    alt: "Konsep desain dashboard dan tampilan digital campaign",
  },
  {
    category: "custom",
    label: "Custom Website",
    number: "04",
    title: "Modern Web Experience",
    description:
      "Eksplorasi konsep antarmuka website modern yang mengutamakan struktur informasi dan kemudahan penggunaan.",
    tech: "UI Design · Web Experience",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=85",
    alt: "Konsep tampilan antarmuka website modern",
  },
];

const filters = [
  { label: "Semua Proyek", value: "all" },
  { label: "Corporate", value: "corporate" },
  { label: "E-Commerce", value: "ecommerce" },
  { label: "Landing Page", value: "landing" },
  { label: "Custom Web", value: "custom" },
];

type PortfolioProps = {
  limit?: number;
};

export default function Portfolio({ limit }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  const isFullPage = typeof limit !== "number";

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const visibleProjects =
    typeof limit === "number"
      ? filteredProjects.slice(0, limit)
      : filteredProjects;

  return (
    <section
      id="proyek-pilihan"
      className="relative w-full overflow-hidden bg-surface py-20 md:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        
        {/* HEADER */}
        <div className="mb-12 lg:mb-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-3">
                                <span className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-muted sm:text-xs">
                  Selected Works
                </span>
              </div>

              <h2 className="font-headline text-3xl font-bold leading-tight tracking-tight text-text-main sm:text-4xl lg:text-5xl">
                Ide Digital, Potensi Tanpa Batas.
                
                
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Eksplorasi konsep website yang menggabungkan estetika,
                strategi, dan pengalaman digital untuk berbagai kebutuhan
                bisnis.
              </p>
            </div>

            <div className="flex items-end gap-5 border-t border-border-subtle pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="font-headline text-4xl font-bold text-text-main">
                  04
                </p>
                <p className="mt-1 font-label text-[10px] uppercase tracking-wider text-muted">
                  Design Concepts
                </p>
              </div>
              <div className="mb-1 h-10 w-px bg-border-subtle" />
              <p className="max-w-[130px] text-xs leading-relaxed text-muted">
                Eksplorasi desain untuk berbagai kebutuhan website bisnis.
              </p>
            </div>
          </div>

          {/* FILTER */}
          {isFullPage && (
            <div className="mt-12 flex flex-wrap items-center gap-2 border-y border-border-subtle py-5">
              <span className="mr-3 font-label text-[10px] uppercase tracking-widest text-muted">
                Filter:
              </span>

              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={activeFilter === filter.value}
                  className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                    activeFilter === filter.value
                      ? "border-primary bg-primary text-dark-text"
                      : "border-border-subtle bg-transparent text-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-7 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
          {visibleProjects.map((project, index) => {
            const featured = index === 0 || index === 3;

            return (
              <article
                key={project.number}
                data-category={project.category}
                className={`group min-w-0 ${
                  featured ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden bg-dark-surface">
                  <div
                    className={`relative w-full overflow-hidden ${
                      featured ? "aspect-[16/10]" : "aspect-[16/11]"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                    {/* TOP LABEL */}
                    <div className="absolute left-5 top-5 flex items-center gap-2">
                      <span className="border border-white/30 bg-black/25 px-3 py-2 font-label text-[9px] uppercase tracking-wider text-white backdrop-blur-md">
                        {project.label}
                      </span>
                    </div>

                    {/* CONCEPT LABEL */}
                    <div className="absolute right-5 top-5">
                      <span className="bg-accent px-3 py-2 font-label text-[9px] font-bold uppercase tracking-wider text-primary">
                        Concept Design
                      </span>
                    </div>

                    {/* IMAGE NUMBER */}
                    <div className="absolute bottom-5 left-5">
                      <span className="font-headline text-5xl font-bold tracking-tighter text-white/90 sm:text-6xl">
                        {project.number}
                      </span>
                    </div>

                    {/* HOVER ICON */}
                    <div className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-accent text-primary opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-xl">↗</span>
                    </div>
                  </div>
                </div>

                {/* PROJECT DETAILS */}
                <div className="pt-6">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      {project.label}
                    </span>
                    <span className="h-px flex-1 bg-border-subtle" />
                    <span className="font-label text-[10px] text-muted">
                      AHONKA / {project.number}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                    <div className="max-w-lg">
                      <h3 className="font-headline text-xl font-bold tracking-tight text-text-main transition-colors duration-300 group-hover:text-muted sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {project.description}
                      </p>
                    </div>

                    <Link
                      href="/kontak"
                      className="inline-flex shrink-0 items-center gap-3 self-start border-b border-primary pb-2 text-xs font-bold text-primary transition-all duration-300 hover:gap-5"
                    >
                      Diskusikan Proyek
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-border-subtle pt-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-[11px] font-medium text-muted">
                      {project.tech}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* EMPTY STATE */}
        {visibleProjects.length === 0 && (
          <div className="border border-dashed border-border-subtle py-20 text-center">
            <p className="font-headline text-xl font-bold text-text-main">
              Belum ada proyek dalam kategori ini.
            </p>
            <p className="mt-2 text-sm text-muted">
              Silakan pilih kategori lainnya.
            </p>
          </div>
        )}

        {/* FOOTER NOTE */}
        {isFullPage && (
          <div className="mt-20 flex flex-col justify-between gap-5 border-t border-border-subtle pt-7 sm:flex-row sm:items-center">
            <p className="max-w-xl text-xs leading-relaxed text-muted">
              Seluruh tampilan di atas merupakan konsep desain untuk
              menunjukkan pendekatan visual dan eksplorasi AHONKA.
            </p>

            <Link
              href="/kontak"
              className="group inline-flex items-center gap-3 text-sm font-bold text-primary"
            >
              Punya proyek serupa?
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
