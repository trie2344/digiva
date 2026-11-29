
const testimonials = [
  {
    quote:
      "Sebelum ke DIGIVA, website lama kami lambat dan tidak ada closing sama sekali. Setelah dirombak total, leads dari Google Search melonjak 3x lipat dalam waktu 2 bulan. Sangat komunikatif dan tepat waktu!",
    name: "Hendro Prasetyo, S.H.",
    role: "Managing Partner — Jakarta",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAc8kcc6hHTOolis66Chbhp3KlE6Z-G8BSTWDJ5Ov0A2968CimacpOUklKYZEITbk1hViHZgdTo-VLx8uxT4kDVTnGRbQUPceiUx1_AlKOdy0hRe2RyiFwh3GJcfvOQnk6Z_rV0zEKZAoy1BjXRTABQQD0Nv94CDCx6jFrTjrjbbsU5UxgDhmvHM-EQvSKm8EUOiyFcFhIyAurXntjxxnQWQtimoNliGtVGMgbztmY",
    alt: "Portrait photo of an Indonesian male corporate executive",
  },
  {
    quote:
      "Fitur e-commerce yang dibuat DIGIVA sangat memudahkan pelanggan roastery kami belanja online. Integrasi QRIS dan kurir instan berjalan tanpa celah. Omzet digital kami naik drastis tanpa perlu marketplace pihak ketiga.",
    name: "Clara Anggraini",
    role: "Co-Founder & CEO — Bandung",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBFbOAgWEljr3PMwklnOhjZx5Cn_ZWjFb_jct0FZ1q6t6JLWLlx2qxuO2UuR_RgLLpCxCkEusQs9IPthCHTEKBb7djRJp2DzybEbU8dKdgavs3CY3Y4RNMB58_0-iNIbPB4lPaaniydxc7Kd50zXFMQoExrCwnoUzU8mA_gFNJjjAh9rhgvTEJpIUdfVSRAEhXbg_Y0nfiC5w8t7tiebs2ASKUaCHOgpVGzaDxTuNI",
    alt: "Portrait photo of an Indonesian female creative entrepreneur",
  },
  {
    quote:
      "Tim engineering DIGIVA sangat kompeten. Proyek custom portal tracking kami yang cukup rumit berhasil dieksekusi bersih dengan performa yang cepat dan dokumentasi kode yang sangat rapi.",
    name: "Bramantyo Wicaksono",
    role: "CTO Traxi Group — Surabaya",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDMiRgdwmIvH4qj-ARYpuXdGNdYICK3yXITHQyDAYKv2nDets9zU0Tno9FvOMRt-1Jbd5NJiLGHsC29rcE363RvAoz5rbj5OJcVLC6r_Fwuk8oQuwwYH_BUlpJzMBAXASxIkCdR4TFK5z2raQJGlWXB8IMcndYr_ArNsy8r9L_w4Nh5drtXYr6BK5JAMV0SA1EORxGo8TC7MJfch2S5vWvu8jCjpSzlc8j4HRiFlkM",
    alt: "Portrait photo of a professional Asian tech founder",
  },
];

export default function Testimonials() {
  return (
    <section
      className="w-full py-20 lg:py-28 bg-bg-main border-y border-border-subtle relative"
      id="testimoni"
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border-subtle text-primary font-semibold text-xs mb-3 shadow-xs">
            <span className="material-symbols-outlined text-[16px]">
              reviews
            </span>
            Kisah Sukses Klien
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl text-primary font-extrabold tracking-tight">
            Kata Pemilik Bisnis Tentang DIGIVA
          </h2>

          <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
            Kepuasan dan kemajuan bisnis Anda adalah tolok ukur kesuksesan
            utama studio kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="p-8 rounded-2xl bg-surface border border-border-subtle flex flex-col justify-between shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
            >
              <div>
                <div className="flex items-center gap-1 text-primary mb-6">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>

                <p className="text-sm sm:text-base text-text-main italic leading-relaxed mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border-subtle">
                <div className="w-11 h-11 rounded-full bg-bg-main overflow-hidden shrink-0 border border-border-subtle">
                  <img
                    className="w-full h-full object-cover"
                    alt={item.alt}
                    src={item.image}
                  />
                </div>

                <div>
                  <span className="text-sm font-bold text-primary block leading-tight">
                    {item.name}
                  </span>
                  <span className="text-xs text-muted">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
