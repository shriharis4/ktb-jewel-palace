import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ktbjewelpalace.com";

  // Static pages
  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily" as const, priority: 1 },
    { url: `${baseUrl}/collections`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${baseUrl}/bridal`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/schemes`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/testimonials`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${baseUrl}/track`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.4 },
  ];

  // In production, fetch product slugs from Sanity:
  // const products = await client.fetch(`*[_type == "product"]{ "slug": slug.current }`);
  // const productPages = products.map(p => ({
  //   url: `${baseUrl}/collections/${p.slug}`,
  //   lastModified: new Date(),
  //   changeFrequency: 'weekly' as const,
  //   priority: 0.7,
  // }));

  // Demo product pages
  const demoProductSlugs = [
    "lakshmi-gold-necklace",
    "diamond-solitaire-ring",
    "silver-filigree-bangles",
    "bridal-kundan-set",
    "temple-gold-haram",
    "mens-cuban-link",
    "ruby-gold-pendant",
    "antique-gold-choker",
  ];

  const productPages = demoProductSlugs.map((slug) => ({
    url: `${baseUrl}/collections/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...productPages];
}
