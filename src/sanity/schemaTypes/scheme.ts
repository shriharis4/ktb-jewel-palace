import { defineField, defineType } from "sanity";

export const scheme = defineType({
  name: "scheme",
  title: "Gold Savings Scheme",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Scheme Name",
      type: "string",
      validation: (Rule) => Rule.required(),
      description: "e.g., 'KTB Gold Saver — 11 Month Plan'",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tenure",
      title: "Tenure (months)",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: "monthlyAmount",
      title: "Monthly Instalment (₹)",
      type: "number",
      validation: (Rule) => Rule.required().positive(),
      description: "Minimum monthly amount for this tier",
    }),
    defineField({
      name: "benefits",
      title: "Benefits",
      type: "array",
      of: [{ type: "string" }],
      description: "List each benefit as a separate item",
    }),
    defineField({
      name: "terms",
      title: "Terms & Conditions",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "faq",
      title: "Frequently Asked Questions",
      type: "array",
      of: [
        {
          type: "object",
          name: "faqItem",
          title: "FAQ Item",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "name",
      tenure: "tenure",
      amount: "monthlyAmount",
    },
    prepare({ title, tenure, amount }) {
      return {
        title,
        subtitle: `₹${amount}/month × ${tenure} months`,
      };
    },
  },
});
