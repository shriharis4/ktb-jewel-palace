import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("KTB Jewel Palace")
    .items([
      // Site Settings singleton
      S.listItem()
        .title("⚙️ Site Settings")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings")
        ),

      S.divider(),

      // Catalogue
      S.listItem()
        .title("💎 Products")
        .id("products")
        .child(S.documentTypeList("product").title("All Products")),

      S.listItem()
        .title("📂 Categories")
        .id("categories")
        .child(S.documentTypeList("category").title("Categories")),

      S.divider(),

      // Homepage Content
      S.listItem()
        .title("🖼️ Homepage Banners")
        .id("banners")
        .child(S.documentTypeList("banner").title("Banners")),

      S.listItem()
        .title("📊 Gold & Silver Rates")
        .id("goldRates")
        .child(S.documentTypeList("goldRate").title("Gold Rates")),

      S.listItem()
        .title("📸 Instagram Gallery")
        .id("instagramPosts")
        .child(S.documentTypeList("instagramPost").title("Instagram Posts")),

      S.divider(),

      // Customer Relations
      S.listItem()
        .title("⭐ Testimonials")
        .id("testimonials")
        .child(S.documentTypeList("testimonial").title("Testimonials")),

      S.listItem()
        .title("💰 Gold Savings Schemes")
        .id("schemes")
        .child(S.documentTypeList("scheme").title("Schemes")),

      S.divider(),

      // Operations
      S.listItem()
        .title("📦 Orders & Repairs")
        .id("orders")
        .child(S.documentTypeList("order").title("Orders & Repairs")),

      S.listItem()
        .title("📩 Enquiries")
        .id("enquiries")
        .child(S.documentTypeList("enquiry").title("Customer Enquiries")),
    ]);
