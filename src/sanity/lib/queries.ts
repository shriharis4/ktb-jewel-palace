import { groq } from "next-sanity";

// Products
export const getAllProductsQuery = groq`
  *[_type == "product"] | order(createdAt desc) {
    _id,
    name,
    slug,
    "images": images[].asset->url,
    category->{_id, name, slug},
    subcategory,
    weight,
    purity,
    price,
    isEnquireOnly,
    occasions,
    isFeatured,
    isNew,
    createdAt
  }
`;

export const getProductBySlugQuery = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    images,
    category->{_id, name, slug},
    subcategory,
    weight,
    purity,
    makingChargeNote,
    description,
    price,
    isEnquireOnly,
    occasions,
    isFeatured,
    isNew,
    createdAt
  }
`;

export const getProductsByCategoryQuery = groq`
  *[_type == "product" && category->slug.current == $categorySlug] | order(createdAt desc) {
    _id,
    name,
    slug,
    "images": images[].asset->url,
    category->{_id, name, slug},
    weight,
    purity,
    price,
    isEnquireOnly,
    occasions,
    isFeatured,
    createdAt
  }
`;

export const getFeaturedProductsQuery = groq`
  *[_type == "product" && isFeatured == true] | order(createdAt desc)[0...12] {
    _id,
    name,
    slug,
    "images": images[].asset->url,
    category->{_id, name, slug},
    weight,
    purity,
    price,
    isEnquireOnly,
    createdAt
  }
`;

// Categories
export const getAllCategoriesQuery = groq`
  *[_type == "category"] | order(displayOrder asc) {
    _id,
    name,
    slug,
    icon,
    description,
    image,
    displayOrder,
    "productCount": count(*[_type == "product" && references(^._id)])
  }
`;

// Banners
export const getActiveBannersQuery = groq`
  *[_type == "banner" && isActive == true] | order(displayOrder asc) {
    _id,
    title,
    subtitle,
    image,
    ctaText,
    ctaLink,
    displayOrder
  }
`;

// Gold Rate
export const getLatestGoldRateQuery = groq`
  *[_type == "goldRate"] | order(date desc)[0] {
    _id,
    date,
    gold24k,
    gold22k,
    gold18k,
    silver,
    source,
    lastUpdated
  }
`;

// Testimonials
export const getFeaturedTestimonialsQuery = groq`
  *[_type == "testimonial" && isFeatured == true] | order(date desc)[0...10] {
    _id,
    name,
    rating,
    text,
    date,
    isVerified
  }
`;

export const getAllTestimonialsQuery = groq`
  *[_type == "testimonial"] | order(date desc) {
    _id,
    name,
    rating,
    text,
    date,
    isVerified,
    isFeatured
  }
`;

// Schemes
export const getAllSchemesQuery = groq`
  *[_type == "scheme" && isActive == true] | order(monthlyAmount asc) {
    _id,
    name,
    description,
    tenure,
    monthlyAmount,
    benefits,
    terms,
    faq
  }
`;

// Order Tracking
export const getOrderByIdQuery = groq`
  *[_type == "order" && orderId == $orderId][0] {
    _id,
    orderId,
    customerName,
    phone,
    type,
    status,
    statusHistory,
    notes,
    createdAt
  }
`;

// Instagram Posts
export const getInstagramPostsQuery = groq`
  *[_type == "instagramPost"] | order(displayOrder asc)[0...12] {
    _id,
    image,
    caption,
    link,
    displayOrder
  }
`;

// Site Settings
export const getSiteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    _id,
    shopName,
    address,
    phone,
    whatsapp,
    mapEmbedUrl,
    hours,
    socialLinks,
    metaDescription,
    announcementBar
  }
`;
