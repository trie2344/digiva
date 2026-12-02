
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";

type BlogCardProps = {
  post: {
    _id: string;
    title: string;
    slug: string | null;
    excerpt: string;
    category: string;
    coverImage: Parameters<typeof urlFor>[0];
    imageAlt: string;
    author: string;
    publishedAt: string;
  };
};

export default function BlogCard({ post }: BlogCardProps) {
  const imageUrl = urlFor(post.coverImage)
    .width(900)
    .height(600)
    .fit("crop")
    .auto("format")
    .url();

  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(post.publishedAt));

  return (
    <article className="group min-w-0">
      <Link
        href={`/blog/${post.slug}`}
        className="block"
        aria-label={`Baca artikel ${post.title}`}
      >
        {/* IMAGE */}
        <div className="relative aspect-[16/10] overflow-hidden bg-dark-surface">
          <Image
            src={imageUrl}
            alt={post.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute left-4 top-4 bg-accent px-3 py-2 font-label text-[9px] font-bold uppercase tracking-wider text-primary">
            {post.category}
          </div>

          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

          <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-accent text-primary opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            ↗
          </div>
        </div>

        {/* CONTENT */}
        <div className="pt-5">
          <div className="flex flex-wrap items-center gap-2 font-label text-[9px] uppercase tracking-wider text-muted">
            <span>{formattedDate}</span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span>{post.author}</span>
          </div>

          <h3 className="mt-4 font-headline text-xl font-bold leading-snug tracking-tight text-text-main transition-colors duration-300 group-hover:text-muted sm:text-2xl">
            {post.title}
          </h3>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
            {post.excerpt}
          </p>

          <div className="mt-5 inline-flex items-center gap-3 border-b border-primary pb-2 text-xs font-bold text-primary transition-all duration-300 group-hover:gap-5">
            Baca Artikel
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
