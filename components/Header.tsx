
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portfolio", href: "/portofolio" },
  { label: "Harga", href: "/harga" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Blog", href: "/blog" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      id="main-header"
      className="fixed left-0 top-0 z-50 w-full border-b border-border-subtle/70 bg-surface/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-gutter-mobile md:px-margin-tablet lg:px-margin">
        {/* BRAND */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="AHONKA - Beranda"
          className="group flex shrink-0 items-center gap-3"
        >
          <div className="flex flex-col">
            <span className="font-headline text-xl font-bold uppercase leading-none tracking-tight text-primary sm:text-2xl">
              AHONKA
            </span>

            <span className="mt-1 font-label text-label-sm font-medium uppercase leading-none tracking-[0.12em] text-muted">
              Studio Solusi Digital
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 xl:flex 2xl:gap-8"
        >
          {navigation.map((item) => {
            
const isActive =
  pathname === item.href ||
  (item.href !== "/" && pathname.startsWith(`${item.href}/`));


            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap font-sans text-xs font-semibold uppercase tracking-[0.08em] transition-colors duration-200 ${
                  isActive
                    ? "text-primary"
                    : "text-muted hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          {/* DESKTOP CTA */}
          
<a
  href="https://wa.me/6287759375123?text=Halo%20AHONKA,%20saya%20ingin%20berkonsultasi%20mengenai%20proyek%20website."
  target="_blank"
  rel="noopener noreferrer"
  className="group hidden min-h-11 items-center gap-2.5 bg-primary px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:bg-accent hover:text-primary sm:inline-flex sm:px-6"
>
  <span className="h-2 w-2 animate-pulse rounded-full bg-accent transition-colors group-hover:bg-primary" />
  Konsultasikan Proyek
</a>


          {/* MOBILE MENU BUTTON */}
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 items-center justify-center border border-border-subtle text-primary transition-colors hover:bg-accent xl:hidden"
          >
            <span className="material-symbols-outlined text-[23px]">
              {isMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-t border-border-subtle/70 bg-surface transition-all duration-300 ease-in-out xl:hidden ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] border-t-transparent opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Navigasi mobile"
            className="mx-auto flex max-w-[1440px] flex-col gap-1 px-gutter-mobile py-4 md:px-margin-tablet"
          >
            {navigation.map((item) => {
              
const isActive =
  pathname === item.href ||
  (item.href !== "/" && pathname.startsWith(`${item.href}/`));


              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between px-4 py-3 font-sans text-sm font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-bg-main hover:text-primary ${
                    isActive ? "text-primary" : "text-muted"
                  }`}
                >
                  {item.label}

                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
              );
            })}

            {/* MOBILE CTA */}
            
<a
  href="https://wa.me/6287759375123?text=Halo%20AHONKA,%20saya%20ingin%20berkonsultasi%20mengenai%20proyek%20website."
  target="_blank"
  rel="noopener noreferrer"
  onClick={closeMenu}
  className="mt-3 inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-5 py-3 font-sans text-sm font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-accent hover:text-primary"
>
  <span className="h-2 w-2 rounded-full bg-accent" />
  Konsultasikan Proyek
</a>

          </nav>
        </div>
      </div>
    </header>
  );
}
