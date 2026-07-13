import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "shopName",
      title: "Shop Name",
      type: "string",
      initialValue: "KTB Jewel Palace",
    }),
    defineField({
      name: "address",
      title: "Full Address",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp Number (with country code, no +)",
      type: "string",
      description: "e.g., 918123535300",
    }),
    defineField({
      name: "mapEmbedUrl",
      title: "Google Maps Embed URL",
      type: "url",
    }),
    defineField({
      name: "hours",
      title: "Store Hours",
      type: "object",
      fields: [
        defineField({
          name: "weekdays",
          title: "Weekdays",
          type: "string",
          initialValue: "10:00 AM – 9:00 PM",
        }),
        defineField({
          name: "sunday",
          title: "Sunday",
          type: "string",
          initialValue: "10:00 AM – 8:00 PM",
        }),
        defineField({
          name: "closed",
          title: "Closed On",
          type: "string",
          description: "Leave empty if open all days",
        }),
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Social Media Links",
      type: "object",
      fields: [
        defineField({
          name: "instagram",
          title: "Instagram URL",
          type: "url",
        }),
        defineField({
          name: "facebook",
          title: "Facebook URL",
          type: "url",
        }),
        defineField({
          name: "youtube",
          title: "YouTube URL",
          type: "url",
        }),
      ],
    }),
    defineField({
      name: "metaDescription",
      title: "Default Meta Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "announcementBar",
      title: "Announcement Bar Text",
      type: "string",
      description: "Shows at the top of the site. Leave empty to hide.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
