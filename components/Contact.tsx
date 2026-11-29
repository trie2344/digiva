
"use client";

import { useState, type FormEvent } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  const fieldClass =
    "w-full rounded-xl border border-border-subtle bg-bg-main px-4 py-3 text-sm text-primary placeholder:text-muted/60 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-accent";

  const labelClass = "mb-1.5 block text-xs font-bold text-primary";

  return (
    <section
      id="kontak"
      className="relative w-full border-t border-border-subtle bg-bg-main py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-semibold text-primary shadow-xs">
            <span className="material-symbols-outlined text-[16px]">
              contact_support
            </span>
            Konsultasi Proyek
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-4xl">
            Mari Diskusikan Proyek Website Anda
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Ceritakan kebutuhan bisnis Anda. Tim konsultan DIGIVA siap
            memberikan solusi arsitektur web terbaik, estimasi waktu, dan
            penawaran biaya yang transparan.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
          {/* Kolom kiri */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-5 rounded-3xl border border-border-subtle bg-surface p-6 shadow-sm">
              <h3 className="text-lg font-bold text-primary">
                Informasi Kontak Langsung
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-2xl border border-border-subtle bg-bg-main p-3.5 transition-all hover:border-primary/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-primary transition-colors group-hover:bg-accent">
                    <span className="material-symbols-outlined text-[20px]">
                      chat
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                      WhatsApp Cepat
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-primary">
                      +62 812-3456-7890
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      Respon cepat &lt; 15 menit di jam kerja
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:halo@digiva.id"
                  className="group flex items-start gap-3 rounded-2xl border border-border-subtle bg-bg-main p-3.5 transition-all hover:border-primary/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-primary transition-colors group-hover:bg-accent">
                    <span className="material-symbols-outlined text-[20px]">
                      mail
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                      Email Resmi
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-primary">
                      halo@digiva.id
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      Kirimkan brief atau dokumen RFP
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-2xl border border-border-subtle bg-bg-main p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      schedule
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">
                      Jam Operasional
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-primary">
                      Senin – Jumat
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      09.00 – 18.00 WIB (Sabtu-Minggu Janji Temu)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-3xl border border-border-subtle bg-surface p-6 shadow-sm">
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary">
                Mengapa Konsultasi di DIGIVA?
              </h4>

              <ul className="flex flex-col gap-3 text-xs text-muted sm:text-sm">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined mt-0.5 shrink-0 text-[18px] text-primary">
                    verified
                  </span>
                  <span>
                    <strong className="text-primary">
                      100% Bebas Biaya:
                    </strong>{" "}
                    Konsultasi &amp; rincian estimasi gratis tanpa komitmen
                    finansial di awal.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined mt-0.5 shrink-0 text-[18px] text-primary">
                    verified
                  </span>
                  <span>
                    <strong className="text-primary">
                      Bespoke &amp; Solutif:
                    </strong>{" "}
                    Rekomendasi berdasarkan analisis target market, bukan
                    template asal jadi.
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined mt-0.5 shrink-0 text-[18px] text-primary">
                    verified
                  </span>
                  <span>
                    <strong className="text-primary">
                      Kerahasiaan Terjamin:
                    </strong>{" "}
                    Perjanjian Kerahasiaan (NDA) tersedia untuk proyek bisnis
                    khusus.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Kolom kanan: formulir */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border-subtle bg-surface p-8 shadow-md sm:p-10">
              <div className="mb-6">
                <h3 className="text-xl font-extrabold text-primary">
                  Formulir Konsultasi Proyek
                </h3>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  Isi data singkat berikut dan konsultan kami akan menghubungi
                  Anda dengan penawaran terbaik.
                </p>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-primary/20 bg-accent/25 p-4"
                >
                  <span className="material-symbols-outlined mt-0.5 shrink-0 text-[22px] text-primary">
                    check_circle
                  </span>
                  <div className="text-xs text-primary sm:text-sm">
                    <p className="font-bold">
                      Terima kasih! Permintaan konsultasi Anda telah diterima.
                    </p>
                    <p className="mt-0.5 text-text-main">
                      Tim DIGIVA akan segera menghubungi Anda via WhatsApp atau
                      email dalam waktu kurang dari 15 menit pada jam kerja.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="nama">
                      Nama Lengkap *
                    </label>
                    <input
                      id="nama"
                      name="nama"
                      className={fieldClass}
                      placeholder="e.g. Hendra Pratama"
                      required
                      type="text"
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="bisnis">
                      Nama Bisnis / Perusahaan
                    </label>
                    <input
                      id="bisnis"
                      name="bisnis"
                      className={fieldClass}
                      placeholder="e.g. PT Maju Digital Indonesia"
                      type="text"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="whatsapp">
                      Nomor WhatsApp Aktif *
                    </label>
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      className={fieldClass}
                      placeholder="e.g. 0812xxxxxxxx"
                      required
                      type="tel"
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="email">
                      Email Bisnis *
                    </label>
                    <input
                      id="email"
                      name="email"
                      className={fieldClass}
                      placeholder="nama@perusahaan.com"
                      required
                      type="email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="layanan">
                      Pilihan Layanan *
                    </label>
                    <select
                      id="layanan"
                      name="layanan"
                      className={fieldClass}
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Pilih Jenis Layanan...
                      </option>
                      <option value="Professional Website Design">
                        Professional Website Design
                      </option>
                      <option value="WordPress & Elementor Dev">
                        WordPress &amp; Elementor Dev
                      </option>
                      <option value="Custom Web Development">
                        Custom Web Development (Next.js/Laravel)
                      </option>
                      <option value="Landing Page Konversi Tinggi">
                        Landing Page Konversi Tinggi
                      </option>
                      <option value="E-Commerce Storefront">
                        E-Commerce Storefront
                      </option>
                      <option value="Website Redesign & Revamp">
                        Website Redesign &amp; Revamp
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
                      defaultValue="Rp 3.5 Juta – 7 Juta (Business Pro)"
                    >
                      <option value="< Rp 3 Juta (Starter)">
                        &lt; Rp 3 Juta (Starter)
                      </option>
                      <option value="Rp 3.5 Juta – 7 Juta (Business Pro)">
                        Rp 3.5 Juta – 7 Juta (Business Pro)
                      </option>
                      <option value="> Rp 7.5 Juta (Enterprise / Custom)">
                        &gt; Rp 7.5 Juta (Enterprise / Custom)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="pesan">
                    Pesan / Detail Kebutuhan *
                  </label>
                  <textarea
                    id="pesan"
                    name="pesan"
                    className={fieldClass}
                    placeholder="Ceritakan tujuan website Anda, fitur yang diinginkan, atau referensi desain..."
                    required
                    rows={4}
                  />
                </div>

                <button
                  className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-sm font-extrabold text-primary shadow-md transition-all hover:bg-accent-hover hover:shadow-lg sm:text-base"
                  type="submit"
                >
                  <span>Kirim Permintaan Konsultasi Gratis</span>
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </button>

                <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted">
                  <span className="material-symbols-outlined text-[14px] text-primary">
                    lock
                  </span>
                  <span>
                    Data Anda 100% aman dan hanya digunakan untuk keperluan
                    konsultasi proyek DIGIVA.
                  </span>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
