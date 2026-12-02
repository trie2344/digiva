
import { defineField, defineType } from "sanity";

export const blogPost = defineType({
  name: "blogPost",
  title: "Artikel Blog",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Judul Artikel",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "URL Artikel (Slug)",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "excerpt",
      title: "Ringkasan Artikel",
      description: "Ringkasan singkat untuk kartu blog dan SEO.",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(200),
    }),

    defineField({
      name: "category",
      title: "Kategori",
      type: "string",
      options: {
        list: [
          { title: "Website", value: "Website" },
          { title: "SEO", value: "SEO" },
          { title: "WordPress", value: "WordPress" },
          { title: "Digital Marketing", value: "Digital Marketing" },
          { title: "Tips Bisnis", value: "Tips Bisnis" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "coverImage",
      title: "Gambar Utama",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "imageAlt",
      title: "Alt Text Gambar",
      description: "Deskripsikan gambar untuk aksesibilitas dan SEO.",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "author",
      title: "Penulis",
      type: "string",
      initialValue: "AHONKA",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "publishedAt",
      title: "Tanggal Publikasi",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "body",
      title: "Isi Artikel",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Underline", value: "underline" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  defineField({
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (Rule) => Rule.required(),
                  }),
                ],
              },
            ],
          },
        },
        {
          type: "image",
          options: { hotspot: true },
        },
      ],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "seoTitle",
      title: "SEO Title",
      description: "Judul yang ditampilkan pada hasil pencarian Google.",
      type: "string",
      validation: (Rule) => Rule.max(60),
    }),

    defineField({
      name: "seoDescription",
      title: "SEO Meta Description",
      description: "Deskripsi halaman untuk hasil pencarian Google.",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(160),
    }),

    defineField({
      name: "featured",
      title: "Artikel Unggulan",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "published",
      title: "Publikasikan Artikel",
      description: "Artikel hanya tampil di website jika opsi ini aktif.",
      type: "boolean",
      initialValue: false,
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "coverImage",
    },
  },

  orderings: [
    {
      title: "Terbaru",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
});
