
import { client } from "@/sanity/lib/client";
import { PRICING_QUERY } from "@/sanity/lib/queries";

type PricingPackage = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  audience: string;
  price: number;
  description: string;
  features: string[] | null;
  note: string | null;
  featured: boolean;
  buttonText: string | null;
  order: number;
};

export default async function Pricing() {
  const packages = await client.fetch<PricingPackage[]>(PRICING_QUERY);

  return (
    <section
      id="paket-harga"
      className="w-full border-t border-border-subtle/40 bg-surface py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-gutter border-b border-border-subtle/40 pb-12 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Investasi Transparan
            </div>

            <h2 className="font-headline text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl">
              Pilihan Paket untuk Mengembangkan Bisnis Anda.
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-7">
            <p className="max-w-3xl text-base leading-relaxed text-muted md:text-lg">
              Pilih solusi website yang sesuai dengan kebutuhan dan skala
              bisnis Anda. Setiap paket dirancang untuk membantu bisnis
              tampil lebih profesional di dunia digital.
            </p>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 gap-gutter pt-12 lg:grid-cols-3">
          {packages.map((item, index) => (
            <article
              key={item._id}
              className={`flex flex-col justify-between border p-7 sm:p-8 ${
                item.featured
                  ? "border-primary bg-white"
                  : "border-border-subtle/40 bg-white"
              }`}
            >
              <div>
                {/* Package Header */}
                <div className="mb-6 flex items-start justify-between gap-3 border-b border-border-subtle/30 pb-5">
                  <div>
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-secondary">
                      {item.category}
                    </div>

                    <h3 className="font-headline text-xl font-semibold text-primary sm:text-2xl">
                      {item.name}
                    </h3>
                  </div>

                  <span className="font-mono text-sm text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mb-7 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                {/* Price */}
                <div className="mb-7 border-b border-border-subtle/30 pb-7">
                  <div className="mb-2 text-xs uppercase tracking-wider text-muted">
                    Mulai dari
                  </div>

                  <div className="flex flex-wrap items-baseline gap-1">
                    <span className="text-sm font-semibold text-primary">
                      Rp
                    </span>

                    <span className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                      {new Intl.NumberFormat("id-ID").format(item.price)}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-xs leading-relaxed ${
                      item.featured
                        ? "font-semibold text-secondary"
                        : "text-muted"
                    }`}
                  >
                    {item.note}
                  </p>
                </div>

                {/* Audience */}
                <div className="mb-5">
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Cocok untuk
                  </div>

                  <p className="text-sm font-semibold text-primary">
                    {item.audience}
                  </p>
                </div>

                {/* Features */}
                <div className="border-t border-border-subtle/30 pt-5">
                  <div className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Yang Anda Dapatkan
                  </div>

                  <ul className="space-y-3">
                    {(item.features ?? []).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span className="material-symbols-outlined mt-0.5 shrink-0 text-[18px] text-secondary">
                          check
                        </span>

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA */}
              <a
                href={`https://wa.me/6287759375123?text=${encodeURIComponent(
                  `Halo AHONKA, saya tertarik dengan Paket ${item.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-10 flex min-h-12 w-full items-center justify-center gap-2 px-5 py-3 text-center text-sm font-semibold transition-colors ${
                  item.featured
                    ? "bg-accent text-primary hover:bg-accent-hover"
                    : "border border-primary bg-white text-primary hover:bg-primary hover:text-white"
                }`}
              >
                {item.buttonText || "Konsultasikan Sekarang"}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
