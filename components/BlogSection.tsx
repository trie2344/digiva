
import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import { client } from "@/sanity/lib/client";
import { BLOG_HOME_QUERY } from "@/sanity/lib/queries";
import type { BlogPost } from "@/types/blog";

export default async function BlogSection() {
  const posts = await client.fetch(BLOG_HOME_QUERY);

  return (
    <section className="w-full bg-bg-main py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-gutter-mobile md:px-margin-tablet lg:px-margin">

        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-label text-label-md font-bold uppercase tracking-[0.12em] text-muted">
              Wawasan Bisnis
            </span>

            <h2 className="mt-4 font-headline text-headline-lg-mobile font-bold text-text-main lg:text-headline-lg">
              Catatan & Panduan
            </h2>

            <p className="mt-5 max-w-xl text-body-md text-muted lg:text-body-lg">
              Ringkasan dan tips praktis seputar website serta kehadiran digital untuk mendukung pertumbuhan usaha.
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
            <p className="font-headline text-headline-sm font-semibold text-text-main">
              Artikel segera hadir.
            </p>
            <p className="mt-2 text-body-md text-muted">
              Kami sedang menyiapkan insight dan informasi terbaru untuk Anda.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
