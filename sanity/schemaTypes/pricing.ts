
import { defineField, defineType } from "sanity";

export const pricing = defineType({
  name: "pricing",
  title: "Paket Harga",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "Nama Paket",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "price",
      title: "Harga",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
    }),

    defineField({
      name: "description",
      title: "Deskripsi Paket",
      type: "text",
      rows: 3,
    }),

    defineField({
      name: "features",
      title: "Daftar Fitur",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.min(1),
    }),

    defineField({
      name: "note",
      title: "Catatan Paket",
      type: "string",
    }),

    defineField({
      name: "featured",
      title: "Paket Unggulan",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "buttonText",
      title: "Teks Tombol",
      type: "string",
      initialValue: "Konsultasikan Sekarang",
    }),

    defineField({
      name: "order",
      title: "Urutan Tampilan",
      type: "number",
      initialValue: 0,
    }),

    defineField({
      name: "active",
      title: "Tampilkan di Website",
      type: "boolean",
      initialValue: true,
    }),

defineField({
  name: "category",
  title: "Kategori Paket",
  type: "string",
  validation: (Rule) => Rule.required(),
}),
defineField({
  name: "audience",
  title: "Cocok untuk",
  type: "string",
  validation: (Rule) => Rule.required(),
}),

  ],

  preview: {
    select: {
      title: "name",
      subtitle: "price",
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle:
          typeof subtitle === "number"
            ? `Rp ${subtitle.toLocaleString("id-ID")}`
            : "Harga belum diisi",
      };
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
