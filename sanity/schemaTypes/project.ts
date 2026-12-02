
import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Proyek Pilihan",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Nama Proyek",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "category",
      title: "Kategori Proyek",
      type: "string",
      options: {
        list: [
          { title: "Company Profile", value: "Company Profile" },
          { title: "E-Commerce", value: "E-Commerce" },
          { title: "Landing Page", value: "Landing Page" },
          { title: "Custom Website", value: "Custom Website" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Deskripsi Proyek",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "image",
      title: "Gambar Proyek",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "technologies",
      title: "Teknologi yang Digunakan",
      type: "array",
      of: [{ type: "string" }],
    }),

    defineField({
      name: "liveUrl",
      title: "URL Website",
      type: "url",
    }),

    defineField({
      name: "featured",
      title: "Tampilkan sebagai Proyek Unggulan",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "order",
      title: "Urutan Tampilan",
      type: "number",
      initialValue: 0,
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "image",
    },
  },

  orderings: [
    {
      title: "Urutan Tampilan",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
