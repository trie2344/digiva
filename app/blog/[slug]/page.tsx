
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import type { Metadata } from "next";

import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { BLOG_POST_QUERY } from "@/sanity/lib/queries";

type Props = {
  params: Promise<{ slug: string }>;
};

async function getPost(slug: string) {
  return client.fetch(BLOG_POST_QUERY, { slug });
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Artikel Tidak Ditemukan | AHONKA" };
  }

  const title = post.seoTitle || `${post.title} | AHONKA`;
  const description = post.seoDescription || post.excerpt;
  const image = post.coverImage
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : undefined;

  return {
    title,
    description,

    alternates: {
      canonical: `/blog/${slug}`,
    },

    openGraph: {
      title,
      description,
      url: `/blog/${slug}`,
      images: image ? [image] : [],
      type: "article",
      publishedTime: post.publishedAt,
      siteName: "AHONKA — Digital Solution Studio",
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : [],
    },
  };
}

const portableTextComponents = {
  block: {
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="mb-5 mt-12 font-headline text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="mb-4 mt-9 font-headline text-xl font-bold text-text-main">
        {children}
      </h3>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mb-6 text-base leading-[1.9] text-muted">
        {children}
      </p>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="my-8 border-l-4 border-accent bg-surface px-6 py-5 font-headline text-lg font-semibold leading-relaxed text-text-main">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-bold text-text-main">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em>{children}</em>
    ),
    underline: ({ children }: { children?: React.ReactNode }) => (
      <span className="underline underline-offset-4">{children}</span>
    ),
    link: ({
      children,
      value,
    }: {
      children?: React.ReactNode;
      value?: { href?: string };
    }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-text-main underline decoration-accent decoration-2 underline-offset-4"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }: { value: { asset?: unknown; alt?: string } }) => {
      if (!value?.asset) return null;

      const imageUrl = urlFor(value as Parameters<typeof urlFor>[0])
        .width(1200)
        .auto("format")
        .url();

      return (
        <figure className="my-10">
          <div className="relative aspect-[16/9] overflow-hidden bg-surface">
            <Image
              src={imageUrl}
              alt={value.alt || "Gambar artikel AHONKA"}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>
          {value.alt && (
            <figcaption className="mt-3 text-center text-xs text-muted">
              {value.alt}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

async function BlogDetailContent({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(post.publishedAt));

  const coverUrl = urlFor(post.coverImage)
    .width(1600)
    .height(900)
    .fit("crop")
    .auto("format")
    .url();

  return (
    <main className="w-full bg-bg-main pt-20">
      <article className="mx-auto max-w-[900px] px-margin-mobile py-16 md:px-margin-tablet lg:py-24">
        <Link
          href="/blog"
          className="inline-flex items-center gap-3 text-sm font-semibold text-muted transition-colors hover:text-text-main"
        >
          <span aria-hidden="true">←</span>
          Kembali ke Blog
        </Link>

        <header className="mt-12">
          <span className="font-label text-xs font-bold uppercase tracking-widest text-muted">
            {post.category}
          </span>

          <h1 className="mt-5 font-headline text-3xl font-bold leading-tight tracking-tight text-text-main sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-y border-border-subtle py-5 font-label text-[10px] uppercase tracking-wider text-muted">
            <span>{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <time dateTime={post.publishedAt}>{formattedDate}</time>
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-surface">
          <Image
            src={coverUrl}
            alt={post.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 900px"
            className="object-cover"
          />
        </div>

        <div className="prose-content mt-12">
          <PortableText
            value={post.body}
            components={portableTextComponents}
          />
        </div>

        <div className="mt-16 border-t border-border-subtle pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-3 border-b border-primary pb-2 text-sm font-bold text-primary transition-all hover:gap-5"
          >
            Jelajahi Artikel Lainnya
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </main>
  );
}

export default function BlogDetailPage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
