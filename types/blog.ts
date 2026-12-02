import type { SanityImageSource } from "@sanity/image-url";

export type BlogPost = {
  _id: string;
  title: string;
  slug: string | null;
  excerpt: string;
  category: string;
  coverImage: SanityImageSource;
  imageAlt: string;
  author: string;
  publishedAt: string;
};