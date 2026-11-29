
const faqs = [
  {
    question: "1. Berapa lama proses pembuatan website di DIGIVA?",
    answer:
      "Waktu pengerjaan berkisar antara 3 hingga 14 hari kerja tergantung paket pilihan Anda. Paket Starter Promo memakan waktu 3-5 hari kerja, Business Pro sekitar 7-10 hari kerja, dan website kustom atau toko online e-commerce kompleks memerlukan waktu 14-21 hari kerja.",
  },
  {
    question: "2. Apakah website sudah termasuk hosting, domain, dan SSL?",
    answer:
      "Ya, seluruh paket yang kami sediakan sudah bersifat all-in dan siap pakai. Paket mencakup gratis domain (.com atau domain bisnis lainnya), cloud hosting berkecepatan tinggi dengan server terpercaya selama 1 tahun, serta sertifikat SSL gratis untuk keamanan data pelanggan.",
  },
  {
    question: "3. Apakah website mudah saya kelola sendiri setelah selesai?",
    answer:
      "Tentu saja. Kami membangun antarmuka CMS yang ramah pengguna dengan builder drag-and-drop visual. Selain itu, kami menyertakan sesi demo dan modul video panduan mandiri agar tim Anda dapat memperbarui foto, teks, artikel blog, atau katalog produk tanpa perlu pengetahuan coding teknis.",
  },
  {
    question: "4. Apakah website DIGIVA ramah SEO dan mobile-friendly?",
    answer:
      "Pasti. Standar pengembangan kami mengutamakan arsitektur ultra-responsif yang diuji di puluhan resolusi smartphone dan tablet. Kami juga menerapkan konfigurasi SEO on-page dasar (meta tags, sitemap XML, kompresi gambar generasi modern, dan verifikasi Google Search Console) agar website Anda cepat terindeks.",
  },
  {
    question: "5. Bagaimana skema pembayaran dan termin proyek?",
    answer:
      "Skema pembayaran transparan dan fleksibel dengan sistem termin: DP (uang muka) 50% saat kesepakatan kontrak kerja & pengumpulan materi, kemudian sisa pelunasan 50% setelah website selesai diuji coba di server staging dan disetujui untuk go-live ke domain utama. Kami juga menyediakan invoice bisnis resmi dan faktur pajak.",
  },
  {
    question: "6. Apakah ada garansi dan bantuan purna jual?",
    answer:
      "Ya, setiap proyek dilengkapi garansi perbaikan bug dan kendala teknis gratis selama 30 hari kalender setelah serah terima live. Jika ada kendala tampilan atau fitur yang tidak berfungsi, tim teknis DIGIVA siap membantu dengan respon cepat via grup WhatsApp khusus klien.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative w-full border-t border-border-subtle bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-semibold text-primary shadow-xs">
            <span className="material-symbols-outlined text-[16px] text-primary">
              help
            </span>
            Pertanyaan Umum / FAQ
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-4xl">
            Pertanyaan yang Sering Diajukan
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Temukan jawaban lengkap seputar alur pemesanan, teknis, garansi,
            dan sistem kelola website di DIGIVA.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm transition-all duration-300 open:border-primary/40"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-primary group-hover:text-black">
                <span>{faq.question}</span>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-bg-main text-muted transition-transform duration-300 group-open:rotate-180 group-open:bg-accent group-open:text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    expand_more
                  </span>
                </span>
              </summary>

              <p className="mt-4 border-t border-border-subtle/60 pt-4 text-xs leading-relaxed text-muted sm:text-sm">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-muted sm:text-sm">
            Masih memiliki pertanyaan yang belum terjawab?
            <a
              className="ml-1 inline-flex items-center gap-1 font-bold text-primary hover:underline"
              href="https://wa.me/6281234567890?text=Halo%20DIGIVA,%20saya%20ingin%20bertanya%20seputar%20pembuatan%20website."
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>Tanyakan langsung ke konsultan kami</span>
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
