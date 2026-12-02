
"use client";

import { useState, type FormEvent } from "react";

const WHATSAPP_NUMBER = "6287759375123";

export default function Contact() {
  const [whatsappUrl, setWhatsappUrl] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const message = [
      "Halo AHONKA, saya ingin berdiskusi mengenai proyek website.",
      "",
      `Nama: ${form.get("nama")}`,
      `Bisnis / Perusahaan: ${form.get("bisnis") || "-"}`,
      `WhatsApp: ${form.get("whatsapp")}`,
      `Email: ${form.get("email")}`,
      `Layanan: ${form.get("layanan")}`,
      `Estimasi Budget: ${form.get("budget")}`,
      "",
      "Detail Kebutuhan:",
      form.get("pesan"),
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const fieldClass =
    "w-full rounded-none border border-border-subtle bg-bg-main px-4 py-3.5 text-sm text-primary placeholder:text-muted/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-accent";

  const labelClass =
    "mb-2 block text-xs font-bold uppercase tracking-wide text-primary";

  return (
    <section
      id="kontak-konsultasi"
      className="w-full border-t border-border-subtle bg-bg-main py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        {/* Section Heading */}
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-border-subtle pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Hubungi Kami
            </p>

            <h2 className="max-w-2xl font-headline text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Mari Diskusikan Proyek Website Anda.
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base lg:col-span-5 lg:justify-self-end">
            Ceritakan kebutuhan dan tujuan bisnis Anda. Kami akan membantu
            memahami ruang lingkup proyek dan mendiskusikan solusi website yang
            sesuai.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
          {/* Contact Information */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.15em] text-muted">
                Mulai Percakapan
              </p>

              <h3 className="font-headline text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                Punya pertanyaan atau rencana proyek?
              </h3>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                Hubungi kami melalui WhatsApp untuk menyampaikan ide, kebutuhan,
                atau referensi website yang ingin Anda bangun.
              </p>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo AHONKA, saya ingin berdiskusi mengenai proyek website.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border border-border-subtle bg-surface p-5 transition-colors hover:border-primary"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-accent text-primary">
                <span className="material-symbols-outlined text-2xl">
                  chat
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                  WhatsApp
                </span>
                <span className="mt-1 block text-base font-bold text-primary">
                  Hubungi AHONKA
                </span>
                <span className="mt-1 block text-xs text-muted">
                  Diskusikan kebutuhan proyek Anda
                </span>
              </div>

              <span className="material-symbols-outlined text-xl text-muted transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>

            <div className="border-t border-border-subtle pt-7">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.15em] text-muted">
                Yang Bisa Anda Diskusikan
              </p>

              <ul className="flex flex-col gap-4">
                {[
                  "Kebutuhan dan tujuan website bisnis",
                  "Fitur dan ruang lingkup pengerjaan",
                  "Referensi desain dan identitas brand",
                  "Estimasi biaya dan waktu pengerjaan",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-primary"
                  >
                    <span className="material-symbols-outlined mt-0.5 text-lg text-secondary">
                      check_circle
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-accent bg-surface px-5 py-5">
              <p className="font-headline text-base font-semibold text-primary">
                Setiap bisnis memiliki kebutuhan yang berbeda.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Karena itu, kami memulai dengan memahami kebutuhan proyek
                sebelum menentukan pendekatan pengembangannya.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border border-border-subtle bg-surface p-6 sm:p-9 lg:col-span-7 lg:p-10">
            <div className="mb-8 border-b border-border-subtle pb-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-secondary">
                Formulir Proyek
              </p>

              <h3 className="font-headline text-2xl font-semibold tracking-tight text-primary">
                Ceritakan Kebutuhan Anda.
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                Lengkapi informasi berikut agar kami dapat memahami gambaran
                proyek Anda.
              </p>
            </div>

            {whatsappUrl && (
              <div
                role="status"
                className="mb-6 border border-border-subtle bg-bg-main p-4"
              >
                <p className="text-sm font-bold text-primary">
                  Rincian konsultasi sudah disiapkan.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Jika WhatsApp tidak terbuka otomatis, lanjutkan melalui tautan
                  berikut.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-primary underline underline-offset-4"
                >
                  Buka WhatsApp
                  <span className="material-symbols-outlined text-base">
                    open_in_new
                  </span>
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="nama">
                    Nama Lengkap *
                  </label>
                  <input
                    id="nama"
                    name="nama"
                    type="text"
                    className={fieldClass}
                    placeholder="Nama Anda"
                    autoComplete="name"
                    required
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="bisnis">
                    Nama Bisnis / Perusahaan
                  </label>
                  <input
                    id="bisnis"
                    name="bisnis"
                    type="text"
                    className={fieldClass}
                    placeholder="Nama bisnis Anda"
                    autoComplete="organization"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="whatsapp">
                    Nomor WhatsApp *
                  </label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    className={fieldClass}
                    placeholder="08xxxxxxxxxx"
                    autoComplete="tel"
                    required
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="email">
                    Alamat Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={fieldClass}
                    placeholder="nama@email.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="layanan">
                    Pilihan Layanan *
                  </label>
                  <select
                    id="layanan"
                    name="layanan"
                    className={fieldClass}
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Pilih layanan
                    </option>
                    <option value="Website Company Profile">
                      Website Company Profile
                    </option>
                    <option value="Landing Page">Landing Page</option>
                    <option value="Toko Online (E-Commerce)">
                      Toko Online (E-Commerce)
                    </option>
                    <option value="Website WordPress">
                      Website WordPress
                    </option>
                    <option value="Pembaruan Website (Redesign)">
                      Pembaruan Website (Redesign)
                    </option>
                    <option value="Pengembangan Website Khusus">
                      Pengembangan Website Khusus
                    </option>
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="budget">
                    Estimasi Budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    className={fieldClass}
                    defaultValue="Belum ditentukan"
                  >
                    <option value="Belum ditentukan">
                      Belum ditentukan
                    </option>
                    <option value="Starter Promo - Rp1.850.000">
                      Starter Promo - Rp1.850.000
                    </option>
                    <option value="Business Pro - Rp3.950.000">
                      Business Pro - Rp3.950.000
                    </option>
                    <option value="E-Commerce & Scale - Rp7.450.000">
                      E-Commerce &amp; Scale - Rp7.450.000
                    </option>
                    <option value="Kebutuhan khusus / Custom">
                      Kebutuhan khusus / Custom
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="pesan">
                  Detail Kebutuhan Proyek *
                </label>
                <textarea
                  id="pesan"
                  name="pesan"
                  className={`${fieldClass} min-h-36 resize-y`}
                  placeholder="Ceritakan tujuan website, fitur yang dibutuhkan, atau referensi desain yang Anda miliki..."
                  rows={5}
                  required
                />
              </div>

              <button
                type="submit"
                className="group flex min-h-14 w-full items-center justify-center gap-3 bg-accent px-6 py-4 text-sm font-bold text-primary transition-colors hover:bg-accent-hover sm:text-base"
              >
                Kirim Permintaan Konsultasi
                <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </button>

              <p className="text-center text-xs leading-relaxed text-muted">
                Setelah menekan tombol, Anda akan diarahkan ke WhatsApp untuk
                mengirimkan rincian proyek.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
