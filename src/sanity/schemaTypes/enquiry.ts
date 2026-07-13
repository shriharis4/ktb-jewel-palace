import { defineField, defineType } from "sanity";

export const enquiry = defineType({
  name: "enquiry",
  title: "Enquiry",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Customer Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
    }),
    defineField({
      name: "category",
      title: "Category of Interest",
      type: "string",
      options: {
        list: [
          { title: "Gold Jewellery", value: "gold" },
          { title: "Diamond Jewellery", value: "diamond" },
          { title: "Silver Jewellery", value: "silver" },
          { title: "Bridal Collection", value: "bridal" },
          { title: "Temple Jewellery", value: "temple" },
          { title: "Gold Savings Scheme", value: "scheme" },
          { title: "Custom Order", value: "custom" },
          { title: "Repair", value: "repair" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({
      name: "message",
      title: "Message",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "product",
      title: "Related Product",
      type: "reference",
      to: [{ type: "product" }],
    }),
    defineField({
      name: "createdAt",
      title: "Submitted At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "isRead",
      title: "Read",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "name",
      phone: "phone",
      category: "category",
      isRead: "isRead",
    },
    prepare({ title, phone, category, isRead }) {
      return {
        title: `${isRead ? "" : "🔴 "}${title} — ${phone}`,
        subtitle: category || "General enquiry",
      };
    },
  },
  orderings: [
    {
      title: "Newest First",
      name: "createdAtDesc",
      by: [{ field: "createdAt", direction: "desc" }],
    },
  ],
});
