
import { client } from "@/sanity/lib/client";
import { TESTIMONIALS_QUERY } from "@/sanity/lib/queries";

type Testimonial = {
  _id: string;
  clientName: string;
  role?: string | null;
  company?: string | null;
  quote: string;
  description?: string | null;
  featured?: boolean;
  order?: number;
};

export default async function Testimonials() {
  const testimonials = await client.fetch<Testimonial[]>(
    TESTIMONIALS_QUERY
  );

  if (!testimonials.length) {
    return null;
  }

  return (
    <section className="w-full border-t border-border-subtle/40 bg-surface py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-border-subtle/40 pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Pengalaman Klien
            </div>

            <h2 className="font-headline text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl">
              Kepercayaan Dibangun dari Pengalaman.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
            Kami percaya hubungan yang langgeng dengan klien diawali oleh
            komunikasi yang terbuka, pengerjaan yang bertanggung jawab, serta
            dedikasi menghadirkan karya yang bermutu tinggi.
          </p>
        </div>

        {/* Simulation Notice */}
        <div className="mt-8 border border-border-subtle/40 bg-white px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
            Contoh Konten Simulasi
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Testimonial berikut merupakan konten simulasi untuk memperlihatkan
            tampilan website, bukan ulasan atau pengalaman klien nyata.
          </p>
        </div>

        {/* Testimonials Editorial Mosaic */}
        <div className="grid grid-cols-1 gap-gutter pt-10 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item._id}
              className="flex flex-col justify-between space-y-8 border border-border-subtle/40 bg-white p-8"
            >
              <div className="space-y-4">
                <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-secondary">
                  Simulasi · Bukan Testimoni Nyata
                </div>

                <span className="material-symbols-outlined text-3xl text-secondary">
                  format_quote
                </span>

                <p className="font-headline text-lg font-semibold leading-snug tracking-tight text-primary">
                  “{item.quote}”
                </p>

                {item.description && (
                  <p className="text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 border-t border-border-subtle/20 pt-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border-subtle/40 bg-surface-container font-headline text-lg font-semibold text-primary">
                  {item.clientName.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <div className="text-sm font-bold text-primary">
                    {item.clientName}
                  </div>

                  <div className="text-[11px] uppercase tracking-wider text-muted">
                    {[item.role, item.company].filter(Boolean).join(", ")}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
