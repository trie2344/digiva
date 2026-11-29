
"use client";

import { useState } from "react";

const navigation = [
  { label: "Layanan", href: "#layanan" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Proses Kerja", href: "#proses-kerja" },
  { label: "Paket Harga", href: "#paket-harga" },
  { label: "Kontak", href: "#kontak" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      id="main-header"
      className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle/70 bg-surface/85 backdrop-blur-xl transition-all duration-300"
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-margin-mobile md:px-margin-tablet xl:px-margin">

        {/* BRAND */}
        <a
          href="#"
          onClick={closeMenu}
          aria-label="DIGIVA - Halaman Utama"
          className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-primary transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-10 sm:w-10">
            <span className="text-xl font-black">D</span>
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-extrabold leading-none tracking-tight text-primary sm:text-xl">
              DIGIVA
            </span>
            <span className="mt-1 text-[8px] font-bold uppercase leading-none tracking-[0.16em] text-muted sm:text-[9px]">
              Digital Solution
            </span>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav
          id="desktop-nav"
          aria-label="Navigasi utama"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {navigation.map((item, index) => (
            <a
              key={item.href}
              data-target={item.href.replace("#", "")}
              href={item.href}
              className={`relative whitespace-nowrap py-2 text-[13px] font-semibold transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-accent after:transition-all after:duration-300 ${
                index === 0
                  ? "text-primary after:w-full"
                  : "text-muted after:w-0 hover:text-primary hover:after:w-full"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* DESKTOP CTA */}
        <a
          href="#kontak"
          className="group hidden min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-extrabold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md active:translate-y-0 lg:inline-flex"
        >
          <span>Konsultasi Gratis</span>
          <span className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-1">
            arrow_forward
          </span>
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          id="mobile-menu-btn"
          type="button"
          aria-label={isMenuOpen ? "Tutup Menu Navigasi" : "Buka Menu Navigasi"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-transparent text-primary transition-colors hover:bg-bg-main sm:h-11 sm:w-11 lg:hidden"
        >
          <span className="material-symbols-outlined text-[23px]">
            {isMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-t border-border-subtle/70 bg-surface transition-all duration-300 ease-in-out lg:hidden ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] border-t-transparent opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Navigasi mobile"
            className="mx-auto flex max-w-[1280px] flex-col gap-1 px-margin-mobile py-4 md:px-margin-tablet"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-text-main transition-colors duration-200 hover:bg-bg-main hover:text-primary"
              >
                {item.label}
                <span className="material-symbols-outlined text-[18px] text-muted">
                  arrow_forward
                </span>
              </a>
            ))}

            <a
              href="#faq"
              onClick={closeMenu}
              className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-text-main transition-colors duration-200 hover:bg-bg-main hover:text-primary"
            >
              FAQ
              <span className="material-symbols-outlined text-[18px] text-muted">
                arrow_forward
              </span>
            </a>

            {/* MOBILE CTA */}
            <a
              href="#kontak"
              onClick={closeMenu}
              
className="group mt-3 inline-flex min-h-10 w-fit items-center justify-center gap-2 self-center rounded-full bg-accent px-5 py-2.5 text-xs font-extrabold text-primary transition-all duration-300 hover:bg-accent-hover"

            >
              <span>Konsultasi Gratis</span>
              <span className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
