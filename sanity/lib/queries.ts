
import { defineQuery } from "next-sanity";

// ========================================
// PROYEK PILIHAN
// ========================================

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project"] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    category,
    description,
    image,
    technologies,
    liveUrl,
    featured,
    order
  }
`);

// ========================================
// TESTIMONIAL
// ========================================

export const TESTIMONIALS_QUERY = defineQuery(`
  *[_type == "testimonial"] | order(order asc) {
    _id,
    clientName,
    role,
    company,
    quote,
    description,
    avatar,
    featured,
    order
  }
`);

// ========================================
// PAKET HARGA
// ========================================

export const PRICING_QUERY = defineQuery(`
  *[_type == "pricing" && active == true] | order(order asc) {
    _id,
    name,
    "slug": slug.current,
    category,
    audience,
    price,
    description,
    features,
    note,
    featured,
    buttonText,
    order
  }
`);

// ========================================
// BLOG - SEMUA ARTIKEL
// ========================================

export const BLOG_POSTS_QUERY = defineQuery(`
  *[
    _type == "blogPost" &&
    published == true
  ] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    category,
    coverImage,
    imageAlt,
    author,
    publishedAt,
    featured,
    seoTitle,
    seoDescription
  }
`);

// ========================================
// BLOG - ARTIKEL TERBARU UNTUK HOME
// ========================================

export const BLOG_HOME_QUERY = defineQuery(`
  *[
    _type == "blogPost" &&
    published == true
  ] | order(publishedAt desc)[0...3] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    category,
    coverImage,
    imageAlt,
    author,
    publishedAt,
    featured
  }
`);

// ========================================
// BLOG - ARTIKEL UNGGULAN
// ========================================

export const BLOG_FEATURED_QUERY = defineQuery(`
  *[
    _type == "blogPost" &&
    published == true &&
    featured == true
  ] | order(publishedAt desc)[0...3] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    category,
    coverImage,
    imageAlt,
    author,
    publishedAt
  }
`);

// ========================================
// BLOG - DETAIL ARTIKEL
// ========================================

export const BLOG_POST_QUERY = defineQuery(`
  *[
    _type == "blogPost" &&
    published == true &&
    slug.current == $slug
  ][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    category,
    coverImage,
    imageAlt,
    author,
    publishedAt,
    body,
    seoTitle,
    seoDescription
  }
`);
