
import { Suspense } from "react";
import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import PageBanner from "@/components/PageBanner";
import { client } from "@/sanity/lib/client";
import { BLOG_POSTS_QUERY } from "@/sanity/lib/queries";
import type { BlogPost } from "@/types/blog";

export const metadata = {
  title: "Blog & Wawasan Digital | AHONKA",
  description:
    "Temukan artikel, panduan, dan insight seputar website, SEO, WordPress, dan solusi digital untuk perkembangan bisnis.",
};

async function BlogPostList() {
  const posts = await client.fetch<BlogPost[]>(BLOG_POSTS_QUERY);

  return (
    <section className="w-full bg-bg-main py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-margin-mobile md:px-margin-tablet xl:px-margin">
        <div className="mb-10 flex items-center justify-between border-b border-border-subtle pb-5">
          <span className="font-label text-xs font-bold uppercase tracking-widest text-muted">
            Artikel AHONKA
          </span>
          <span className="font-label text-xs text-muted">
            {posts.length} Artikel
          </span>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h2 className="font-headline text-2xl font-bold text-text-main">
              Belum Ada Artikel
            </h2>
            <p className="mt-3 text-sm text-muted">
              Artikel terbaru dari AHONKA akan segera hadir.
            </p>
            <Link
              href="/"
              className="mt-7 inline-flex border-b border-primary pb-2 text-sm font-bold text-primary"
            >
              Kembali ke Beranda →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default function BlogPage() {
  return (
    <main className="w-full bg-bg-main pt-20">
      <PageBanner
        currentPage="Blog"
        title="Wawasan Digital untuk Bisnis yang Lebih Berkembang."
        description="Jelajahi panduan, insight, dan informasi seputar website serta solusi digital untuk membantu bisnis berkembang di era digital."
      />

      <Suspense fallback={null}>
        <BlogPostList />
      </Suspense>
    </main>
  );
}
