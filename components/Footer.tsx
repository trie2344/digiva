import { connection } from "next/server";

const services = [
  "Website Company Profile",
  "Landing Page",
  "Toko Online (E-Commerce)",
  "Website WordPress",
  "Pembaruan Website",
  "Pengembangan Website Khusus",
];

const navigation = [
  { label: "Beranda", href: "#" },
  { label: "Layanan", href: "#layanan-kami" },
  { label: "Proyek Pilihan", href: "#proyek-pilihan" },
  { label: "Proses Pengerjaan", href: "#proses-pengerjaan" },
  { label: "Paket Harga", href: "#paket-harga" },
  { label: "Hubungi Kami", href: "#kontak-konsultasi" },
];

export default async function Footer() {
  await connection();
  return (
    <footer className="w-full border-t border-white/10 bg-dark-surface pt-16 pb-8 text-dark-text md:pt-20">
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <a href="#" className="inline-flex w-fit items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-accent font-headline text-lg font-bold text-primary">
                D
              </span>

              <span className="font-headline text-2xl font-bold tracking-tight text-dark-text">
                AHONKA
              </span>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-dark-text/70">
              Studio solusi digital yang membantu bisnis membangun website
              profesional melalui perpaduan desain, strategi, dan teknologi.
            </p>

            <a
              href="#kontak-konsultasi"
              className="group mt-1 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-dark-text"
            >
              Mulai Diskusi Proyek
              <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.15em] text-dark-text">
              Navigasi
            </h4>

            <ul className="flex flex-col gap-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-dark-text/65 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.15em] text-dark-text">
              Layanan Kami
            </h4>

            <ul className="flex flex-col gap-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#layanan-kami"
                    className="text-sm text-dark-text/65 transition-colors hover:text-accent"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.15em] text-dark-text">
              Hubungi AHONKA
            </h4>

            <p className="mb-5 max-w-xs text-sm leading-relaxed text-dark-text/65">
              Punya ide atau kebutuhan website untuk bisnis Anda? Mari
              diskusikan proyeknya bersama kami.
            </p>

            <a
              href="https://wa.me/6287759375123?text=Halo%20AHONKA,%20saya%20ingin%20berdiskusi%20tentang%20website."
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
        <div className="flex flex-col gap-4 pt-7 text-xs text-dark-text/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} AHONKA. All rights reserved.
          </p>

          <p>
            Digital Solutions for Better Business.
          </p>
        </div>
      </div>
    </footer>
  );
}
