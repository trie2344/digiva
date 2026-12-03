
"use client";

import { useState } from "react";
import Link from "next/link";

// ========================================
// PORTFOLIO PROJECT TYPE
// ========================================

export type PortfolioProject = {
  _id: string;
  title: string;
  slug: string | null;
  category: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  technologies: string[];
  liveUrl: string | null;
  featured: boolean;
  order: number;
};

// ========================================
// FILTER
// ========================================

const filters = [
  { label: "Semua Proyek", value: "all" },
];

const whatsappUrl =
  "https://wa.me/6287759375123?text=Halo%20AHONKA,%20saya%20ingin%20mendiskusikan%20proyek%20website.";

const DEFAULT_ACCENT_COLOR = "#C1ED00";

// ========================================
// AUTOMATIC ACCENT COLOR DETECTION
// ========================================

function getDominantAccentColor(image: HTMLImageElement): string {
  const canvas = document.createElement("canvas");
  const width = 100;
  const height = 70;

  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d", {
    willReadFrequently: true,
  });

  if (!context) return DEFAULT_ACCENT_COLOR;

  try {
    context.drawImage(image, 0, 0, width, height);

    const pixels = context.getImageData(0, 0, width, height).data;

    const colors: Record<string, number> = {};

    for (let i = 0; i < pixels.length; i += 4) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const saturation = max === 0 ? 0 : (max - min) / max;
      const brightness = max / 255;

      if (saturation < 0.4 || brightness < 0.2 || brightness > 0.95) {
        continue;
      }

      const qr = Math.min(255, Math.round(r / 24) * 24);
      const qg = Math.min(255, Math.round(g / 24) * 24);
      const qb = Math.min(255, Math.round(b / 24) * 24);

      const key = `${qr},${qg},${qb}`;

      colors[key] = (colors[key] || 0) + 1;
    }

    const dominant = Object.entries(colors).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0];

    return dominant ? `rgb(${dominant})` : DEFAULT_ACCENT_COLOR;
  } catch {
    return DEFAULT_ACCENT_COLOR;
  }
}

// ========================================
// COMPONENT PROPS
// ========================================

type PortfolioClientProps = {
  projects: PortfolioProject[];
  limit?: number;
};

// ========================================
// PORTFOLIO CLIENT
// ========================================

export default function PortfolioClient({
  projects,
  limit,
}: PortfolioClientProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  const [accentColors, setAccentColors] = useState<
    Record<string, string>
  >({});

  const isFullPage = typeof limit !== "number";

  // Dynamic categories from Sanity
  const dynamicFilters = [
    ...filters,
    ...Array.from(
      new Set(
        projects
          .map((project) => project.category?.trim())
          .filter((category): category is string => Boolean(category))
      )
    ).map((category) => ({
      label: category,
      value: category,
    })),
  ];

  // Filter projects
  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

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

          {/* TWO COLUMN HEADER */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12 lg:gap-20">

            {/* LEFT COLUMN: TITLE */}
            <div>
              <div className="mb-6 inline-flex items-center gap-3">
                <span className="font-label text-label-md font-semibold uppercase tracking-[0.12em] text-muted">
                  Portofolio & Konsep
                </span>
              </div>

              <h2 className="font-headline text-headline-lg-mobile font-bold text-text-main lg:text-headline-lg">
                Project Pilihan
              </h2>
            </div>

            
{/* RIGHT COLUMN: DESCRIPTION & PROJECT COUNT */}
<div className="grid grid-cols-1 gap-8 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">

  {/* PORTFOLIO DESCRIPTION */}
  <p className="max-w-xl text-body-md leading-relaxed text-muted lg:text-body-lg">
    Eksplorasi Konsep Website untuk Berbagai Kebutuhan Bisnis. <br/>Lihat gambaran pendekatan tata letak sesuai karakter usaha dan cara pelanggan berinteraksi.
  </p>

  

</div>

          </div>

          {/* FILTER */}
          {isFullPage && (
            <div className="mt-12 flex flex-wrap items-center gap-2 border-y border-border-subtle py-5">
              <span className="mr-3 font-label text-label-sm font-semibold uppercase tracking-[0.12em] text-muted">
                Filter:
              </span>

              {dynamicFilters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={activeFilter === filter.value}
                  className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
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
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project._id}
              data-category={project.category}
              className="group min-w-0 overflow-hidden border border-border-subtle bg-bg-main shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* BROWSER PREVIEW */}
              <div className="p-3 pb-0 sm:p-4 sm:pb-0">
                <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">

                  {/* BROWSER BAR */}
                  <div className="flex h-9 items-center gap-1.5 border-b border-border-subtle bg-[#F4F3EE] px-3">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor:
                          accentColors[project._id] ??
                          DEFAULT_ACCENT_COLOR,
                      }}
                    />

                    <span className="h-2.5 w-2.5 rounded-full bg-muted/50" />
                    <span className="h-2.5 w-2.5 rounded-full bg-muted/30" />

                    <div className="ml-2 h-3.5 flex-1 rounded-full bg-surface" />
                  </div>

                  {/* WEBSITE SCREENSHOT */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt || project.title}
                        loading="lazy"
                        crossOrigin="anonymous"
                        onLoad={(event) => {
                          const color = getDominantAccentColor(
                            event.currentTarget
                          );

                          setAccentColors((current) => ({
                            ...current,
                            [project._id]: color,
                          }));
                        }}
                        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-body-sm text-muted">
                        Gambar belum tersedia
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* PROJECT INFORMATION */}
              <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
                <div className="min-w-0">
                  <h3 className="truncate font-headline text-headline-sm font-semibold leading-snug text-text-main">
                    {project.title}
                  </h3>

                  <p className="mt-1 font-label text-label-sm font-semibold uppercase tracking-[0.12em] text-muted">
                    {project.category}
                  </p>
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Preview ${project.title}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border-subtle px-4 py-2.5 text-sm font-semibold text-text-main transition-all duration-300 hover:border-primary hover:bg-primary hover:text-dark-text"
                  >
                    Preview
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* EMPTY STATE */}
        {visibleProjects.length === 0 && (
          <div className="border border-dashed border-border-subtle py-20 text-center">
            <p className="font-headline text-headline-sm font-semibold leading-snug text-text-main">
              Belum ada proyek dalam kategori ini.
            </p>

            <p className="mt-2 text-body-sm leading-relaxed text-muted">
              Silakan pilih kategori lainnya.
            </p>
          </div>
        )}

        {/* VIEW ALL PORTFOLIO */}
        {!isFullPage && (
          <div className="mt-14 flex justify-center">
            <Link
              href="/portofolio"
              className="group inline-flex items-center gap-4 border border-primary px-7 py-4 text-sm font-semibold uppercase tracking-[0.04em] text-primary transition-all duration-300 hover:bg-primary hover:text-white"
            >
              Lihat Semua Portofolio
              <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>
        )}

        {/* FOOTER NOTE */}
        {isFullPage && (
          <div className="mt-20 flex flex-col justify-between gap-5 border-t border-border-subtle pt-7 sm:flex-row sm:items-center">
            <p className="max-w-xl text-body-sm leading-relaxed text-muted">
              Seluruh tampilan di atas merupakan eksplorasi desain dan
              pengembangan website AHONKA.
            </p>

            <Link
              href={whatsappUrl}
              className="group inline-flex items-center gap-3 text-base font-semibold text-primary"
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
