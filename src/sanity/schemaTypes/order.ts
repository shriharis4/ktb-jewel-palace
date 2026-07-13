import { defineField, defineType } from "sanity";

export const order = defineType({
  name: "order",
  title: "Order / Repair",
  type: "document",
  fields: [
    defineField({
      name: "orderId",
      title: "Order ID",
      type: "string",
      validation: (Rule) => Rule.required(),
      description: "Unique tracking ID given to customer (e.g., KTB-2024-001)",
    }),
    defineField({
      name: "customerName",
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
      name: "type",
      title: "Order Type",
      type: "string",
      options: {
        list: [
          { title: "Custom Order", value: "custom" },
          { title: "Repair", value: "repair" },
          { title: "Purchase", value: "purchase" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "status",
      title: "Current Status",
      type: "string",
      options: {
        list: [
          { title: "Received", value: "received" },
          { title: "In Progress", value: "in-progress" },
          { title: "Quality Check", value: "quality-check" },
          { title: "Ready for Pickup", value: "ready" },
          { title: "Delivered", value: "delivered" },
        ],
      },
      initialValue: "received",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "statusHistory",
      title: "Status History",
      type: "array",
      of: [
        {
          type: "object",
          name: "statusEntry",
          title: "Status Entry",
          fields: [
            defineField({
              name: "status",
              title: "Status",
              type: "string",
              options: {
                list: [
                  { title: "Received", value: "received" },
                  { title: "In Progress", value: "in-progress" },
                  { title: "Quality Check", value: "quality-check" },
                  { title: "Ready for Pickup", value: "ready" },
                  { title: "Delivered", value: "delivered" },
                ],
              },
            }),
            defineField({
              name: "timestamp",
              title: "Timestamp",
              type: "datetime",
            }),
            defineField({
              name: "note",
              title: "Note",
              type: "string",
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "notes",
      title: "Internal Notes",
      type: "text",
      rows: 3,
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
      title: "orderId",
      customerName: "customerName",
      status: "status",
    },
    prepare({ title, customerName, status }) {
      const statusLabels: Record<string, string> = {
        received: "📦 Received",
        "in-progress": "🔨 In Progress",
        "quality-check": "🔍 Quality Check",
        ready: "✅ Ready",
        delivered: "🎉 Delivered",
      };
      return {
        title: `${title} — ${customerName}`,
        subtitle: statusLabels[status] || status,
      };
    },
  },
});
