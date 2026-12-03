
import Link from "next/link";
import { connection } from "next/server";


const services = [
  {
    label: "Website Company Profile",
    href: "/blog/website-company-profile",
  },
  {
    label: "Landing Page",
    href: "/blog/landing-page",
  },
  {
    label: "Toko Online (E-Commerce)",
    href: "/blog/website-toko-online",
  },
  {
    label: "Website WordPress",
    href: "/blog/website-wordpress",
  },
  {
    label: "Pembaruan Website",
    href: "/blog/pembaruan-website",
  },
  {
    label: "Pengembangan Website Khusus",
    href: "/blog/website-custom-development",
  },
];


const navigation = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portfolio", href: "/portofolio" },
  { label: "Harga", href: "/harga" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Blog", href: "/blog" },
];

const whatsappUrl =
  "https://wa.me/6287759375123?text=Halo%20AHONKA,%20saya%20ingin%20berdiskusi%20tentang%20website.";

export default async function Footer() {
  await connection();

  return (
    <footer className="w-full border-t border-white/10 bg-dark-surface pt-16 pb-8 text-dark-text md:pt-20">
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Link
              href="/"
              aria-label="AHONKA - Beranda"
              className="inline-flex w-fit items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center bg-accent font-headline text-lg font-bold text-primary">
                D
              </span>

              <span className="font-headline text-2xl font-bold tracking-tight text-dark-text">
                AHONKA
              </span>
            </Link>

            <p className="max-w-sm text-body-md text-dark-text/70 lg:text-body-lg">
              Studio solusi digital yang membantu bisnis membangun website
              profesional melalui perpaduan desain, strategi, dan teknologi.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-1 inline-flex w-fit items-center gap-2 text-base font-semibold text-accent transition-colors hover:text-dark-text"
            >
              Mulai Diskusi Proyek
              <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="mb-5 font-label text-label-md font-bold uppercase tracking-[0.12em] text-dark-text">
              Navigasi
            </h4>

            <ul className="flex flex-col gap-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-base text-dark-text/65 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
{/* Services */}
<div className="lg:col-span-3">
  <h4 className="mb-5 font-label text-label-md font-bold uppercase tracking-[0.12em] text-dark-text">
    Layanan Kami
  </h4>

  <ul className="flex flex-col gap-3">
    {services.map((service) => (
      <li key={service.href}>
        <Link
          href={service.href}
          className="text-base text-dark-text/65 transition-colors hover:text-accent"
        >
          {service.label}
        </Link>
      </li>
    ))}
  </ul>
</div>


          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="mb-5 font-label text-label-md font-bold uppercase tracking-[0.12em] text-dark-text">
              Hubungi AHONKA
            </h4>

            <p className="mb-5 max-w-xs text-body-md text-dark-text/65 lg:text-body-lg">
              Punya ide atau kebutuhan website untuk bisnis Anda? Mari
              diskusikan proyeknya bersama kami.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-3 bg-accent px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-accent-hover"
            >
              <span className="material-symbols-outlined text-xl">
                chat
              </span>
              Hubungi via WhatsApp
              <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-4 pt-7 text-body-sm text-dark-text/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} AHONKA. All rights reserved.
          </p>

          <p>Digital Solutions for Better Business.</p>
        </div>
      </div>
    </footer>
  );
}
