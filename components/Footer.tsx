
export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-dark-surface pt-space-xl pb-space-lg text-dark-text">
      <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="mb-space-xl grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-12">
          {/* Kolom 1 */}
          <div className="flex flex-col gap-space-sm lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm font-black text-primary">
                D
              </div>
              <span className="text-xl font-extrabold tracking-tight text-dark-text">
                DIGIVA
              </span>
            </div>

            <p className="mt-1 max-w-md text-xs leading-relaxed text-dark-text/75 sm:text-sm">
              Digital Solution Studio spesialis website berkinerja tinggi
              untuk bisnis &amp; UMKM Indonesia. Membantu transformasi
              digital dengan solusi terukur, elegan, dan siap konversi.
            </p>

            <div className="mt-2 flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-accent" />
              <span className="text-xs font-bold text-accent">
                Tersedia untuk Proyek Baru &amp; Kemitraan
              </span>
            </div>
          </div>

          {/* Kolom 2 */}
          <div className="flex flex-col gap-space-sm lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-dark-text">
              Daftar Layanan
            </h4>

            <ul className="flex flex-col gap-2 text-xs text-dark-text/75 sm:text-sm">
              <li>
                <a className="transition-colors hover:text-accent" href="#layanan">
                  Professional Website Design
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-accent" href="#layanan">
                  WordPress &amp; Elementor
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-accent" href="#layanan">
                  Custom Web Dev
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-accent" href="#layanan">
                  Landing Page Konversi Tinggi
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-accent" href="#layanan">
                  E-Commerce Storefront
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-accent" href="#layanan">
                  Website Redesign &amp; Speed Optimization
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3 */}
          <div className="flex flex-col gap-space-sm lg:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-dark-text">
              Hubungi Studio
            </h4>

            <div className="flex flex-col gap-2.5 text-xs text-dark-text/75 sm:text-sm">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-accent">
                  chat
                </span>
                <span>WhatsApp: +62 812-3456-7890</span>
              </div>

              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-accent">
                  mail
                </span>
                <span>Email: hello@digiva.id</span>
              </div>

              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-accent">
                  location_on
                </span>
                <span>Lokasi: Jakarta, Indonesia</span>
              </div>

              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-accent">
                  schedule
                </span>
                <span>
                  Jam Operasional: Senin - Jumat (09:00 - 18:00 WIB)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-space-sm border-t border-white/10 pt-space-md text-xs text-dark-text/60 sm:flex-row">
          <p>
            © 2025 DIGIVA: Digital Solution for a Better Business. All rights reserved.
          </p>
          <p className="text-right">
            Dirancang dengan standar performa modern &amp; arsitektur enterprise.
          </p>
        </div>
      </div>
    </footer>
  );
}
