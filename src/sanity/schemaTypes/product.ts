import { defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Product Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "images",
      title: "Product Images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subcategory",
      title: "Subcategory",
      type: "string",
      options: {
        list: [
          { title: "Necklace", value: "necklace" },
          { title: "Chain", value: "chain" },
          { title: "Bangle", value: "bangle" },
          { title: "Ring", value: "ring" },
          { title: "Earring", value: "earring" },
          { title: "Pendant", value: "pendant" },
          { title: "Bracelet", value: "bracelet" },
          { title: "Maang Tikka", value: "maang-tikka" },
          { title: "Nose Ring", value: "nose-ring" },
          { title: "Waist Chain", value: "waist-chain" },
          { title: "Anklet", value: "anklet" },
          { title: "Set", value: "set" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "weight",
      title: "Weight (e.g., '8-10 grams')",
      type: "string",
    }),
    defineField({
      name: "purity",
      title: "Purity",
      type: "string",
      options: {
        list: [
          { title: "24K (999)", value: "24k" },
          { title: "22K (916)", value: "22k" },
          { title: "18K (750)", value: "18k" },
          { title: "14K (585)", value: "14k" },
          { title: "Silver 925", value: "silver-925" },
          { title: "Silver 999", value: "silver-999" },
        ],
      },
    }),
    defineField({
      name: "makingChargeNote",
      title: "Making Charge Note",
      type: "text",
      rows: 2,
      description: "e.g., 'Making charges apply as per weight. Ask in-store for exact pricing.'",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "price",
      title: "Price (₹) — leave empty for 'Enquire for Price'",
      type: "number",
    }),
    defineField({
      name: "isEnquireOnly",
      title: "Enquire for Price Only",
      type: "boolean",
      initialValue: true,
      description: "If checked, shows 'Enquire for Price' instead of amount",
    }),
    defineField({
      name: "occasions",
      title: "Occasions",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Bridal", value: "bridal" },
          { title: "Daily Wear", value: "daily-wear" },
          { title: "Festive", value: "festive" },
          { title: "Temple", value: "temple" },
          { title: "Office Wear", value: "office-wear" },
          { title: "Gifting", value: "gifting" },
        ],
      },
    }),
    defineField({
      name: "isFeatured",
      title: "Featured on Homepage",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "isNew",
      title: "New Arrival",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "createdAt",
      title: "Created At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "category.name",
      media: "images.0",
    },
  },
});
