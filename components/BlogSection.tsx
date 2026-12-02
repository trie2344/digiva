
import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import { client } from "@/sanity/lib/client";
import { BLOG_HOME_QUERY } from "@/sanity/lib/queries";
import type { BlogPost } from "@/types/blog";

export default async function BlogSection() {
  const posts = await client.fetch(BLOG_HOME_QUERY);

  return (
    <section className="w-full bg-bg-main py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-tablet xl:px-margin">

        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-muted">
              Wawasan & Artikel
            </span>

            <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-text-main sm:text-4xl lg:text-5xl">
              Ide Digital untuk
              <br />
              <span className="text-muted">Bisnis Lebih Berkembang.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Temukan insight, panduan, dan tips seputar website serta solusi
              digital untuk mendukung perkembangan bisnis Anda.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-3 border-b border-primary pb-2 text-sm font-bold text-primary transition-all duration-300 hover:gap-5"
          >
            Lihat Semua Artikel
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* BLOG CARDS */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post: BlogPost) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="border border-border-subtle bg-surface px-6 py-12 text-center">
            <p className="font-headline text-xl font-semibold text-text-main">
              Artikel segera hadir.
            </p>
            <p className="mt-2 text-sm text-muted">
              Kami sedang menyiapkan insight dan informasi terbaru untuk Anda.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
