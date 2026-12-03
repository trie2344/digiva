
"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Berapa lama proses pembuatan website di AHONKA?",
    answer:
      "Estimasi pengerjaan bergantung pada jenis dan kompleksitas proyek. Paket Starter Promo diperkirakan 3–5 hari kerja, Business Pro 7–10 hari kerja, dan E-Commerce & Scale 14–21 hari kerja. Waktu pengerjaan dapat disesuaikan dengan kelengkapan materi dan kebutuhan fitur.",
  },
  {
    question: "Apakah website sudah termasuk hosting, domain, dan SSL?",
    answer:
      "Fasilitas domain, hosting, dan SSL mengikuti ketentuan paket serta kebutuhan proyek yang disepakati. Sebelum pengerjaan dimulai, kami akan menjelaskan rincian fasilitas yang termasuk dalam penawaran agar semuanya jelas.",
  },
  {
    question: "Apakah website bisa saya kelola sendiri setelah selesai?",
    answer:
      "Bisa, terutama untuk website yang menggunakan WordPress. Anda dapat mengelola konten seperti teks, gambar, halaman, dan informasi produk melalui dashboard. Fitur pengelolaan akan disesuaikan dengan teknologi dan ruang lingkup proyek.",
  },
  {
    question: "Apakah website AHONKA ramah SEO dan mobile-friendly?",
    answer:
      "Website dirancang responsif agar dapat digunakan melalui smartphone, tablet, maupun desktop. Struktur halaman juga dapat disiapkan dengan memperhatikan praktik SEO dasar, seperti susunan heading, judul halaman, dan deskripsi meta sesuai kebutuhan proyek.",
  },
  {
    question: "Bagaimana skema pembayaran proyek?",
    answer:
      "Skema pembayaran akan dijelaskan dalam penawaran sebelum proyek dimulai. Besaran pembayaran, termin, dan tahapan pelunasan disepakati bersama berdasarkan jenis serta ruang lingkup pekerjaan.",
  },
  {
    question: "Apakah tersedia bantuan setelah website selesai?",
    answer:
      "Kami dapat mendiskusikan kebutuhan bantuan setelah website diserahterimakan, termasuk pembaruan konten, pengembangan fitur, maupun perbaikan teknis. Ruang lingkup dan ketentuan dukungan disesuaikan dengan kesepakatan proyek.",
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleFAQ = (index: number) => {
    setOpenItems((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  return (
    <section
      id="faq"
      className="w-full border-t border-border-subtle bg-surface py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        {/* Section Heading */}
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-border-subtle pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Pertanyaan Umum
            </p>

            <h2 className="font-headline text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Hal yang Perlu Anda Ketahui.
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base lg:col-span-5 lg:justify-self-end">
            Informasi seputar proses pengerjaan, layanan, teknologi, dan
            kebutuhan website sebelum Anda memulai proyek bersama AHONKA.
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {faqs.map((faq, index) => {
            const isOpen = openItems.includes(index);

            return (
              <div
                key={faq.question}
                className="border-b border-border-subtle"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-left"
                >
                  <div className="flex items-start gap-4">
                    <span className="pt-0.5 font-mono text-xs text-secondary">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="font-headline text-base font-semibold tracking-tight text-primary transition-colors duration-300 hover:text-secondary sm:text-lg">
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "border-accent bg-accent text-primary"
                        : "border-border-subtle bg-bg-main text-primary"
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-xl transition-transform duration-300 ease-in-out ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      add
                    </span>
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-500 ease-in-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                  }}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`max-w-3xl pb-7 pl-9 text-sm leading-relaxed text-muted transition-opacity duration-300 sm:pl-12 ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 flex flex-col gap-4 border border-border-subtle bg-bg-main p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="font-headline text-lg font-semibold text-primary">
              Masih punya pertanyaan?
            </h3>
            <p className="mt-1 text-sm text-muted">
              Diskusikan kebutuhan website Anda bersama AHONKA.
            </p>
          </div>

          <a
            href="https://wa.me/6287759375123?text=Halo%20AHONKA,%20saya%20ingin%20bertanya%20seputar%20pembuatan%20website."
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-secondary"
          >
            Hubungi AHONKA
            <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
