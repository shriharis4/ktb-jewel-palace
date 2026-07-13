import { defineField, defineType } from "sanity";

export const banner = defineType({
  name: "banner",
  title: "Homepage Banner",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Banner Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
    }),
    defineField({
      name: "image",
      title: "Banner Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ctaText",
      title: "Button Text",
      type: "string",
      description: "e.g., 'Explore Collection', 'Start Saving'",
    }),
    defineField({
      name: "ctaLink",
      title: "Button Link",
      type: "string",
      description: "e.g., /collections, /schemes",
    }),
    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "isActive",
      media: "image",
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: subtitle ? "✅ Active" : "❌ Inactive",
      };
    },
  },
});
