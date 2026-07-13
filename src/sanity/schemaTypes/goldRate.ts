import { defineField, defineType } from "sanity";

export const goldRate = defineType({
  name: "goldRate",
  title: "Gold & Silver Rate",
  type: "document",
  fields: [
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "gold24k",
      title: "Gold 24K (₹ per gram)",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: "gold22k",
      title: "Gold 22K (₹ per gram)",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: "gold18k",
      title: "Gold 18K (₹ per gram)",
      type: "number",
    }),
    defineField({
      name: "silver",
      title: "Silver (₹ per gram)",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: "source",
      title: "Source",
      type: "string",
      options: {
        list: [
          { title: "API (DrHint)", value: "api" },
          { title: "Manual Entry", value: "manual" },
        ],
      },
      initialValue: "manual",
    }),
    defineField({
      name: "lastUpdated",
      title: "Last Updated",
      type: "datetime",
    }),
  ],
  preview: {
    select: {
      title: "date",
      gold22k: "gold22k",
    },
    prepare({ title, gold22k }) {
      return {
        title: `Rate: ${title}`,
        subtitle: `22K: ₹${gold22k}/g`,
      };
    },
  },
  orderings: [
    {
      title: "Date (Newest)",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
});
