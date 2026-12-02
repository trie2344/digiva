
import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",

  fields: [
    defineField({
      name: "clientName",
      title: "Nama Klien",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "role",
      title: "Jabatan",
      type: "string",
    }),

    defineField({
      name: "company",
      title: "Nama Perusahaan",
      type: "string",
    }),

    defineField({
      name: "quote",
      title: "Kutipan Testimonial",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Detail Pengalaman Klien",
      type: "text",
      rows: 5,
    }),

    defineField({
      name: "avatar",
      title: "Foto Klien",
      type: "image",
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "featured",
      title: "Testimonial Unggulan",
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
      title: "clientName",
      subtitle: "company",
      media: "avatar",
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
