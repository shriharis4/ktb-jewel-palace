// Demo data types for KTB Jewel Palace.
// This is a static demo site — `images` are plain URL strings rather than
// a CMS image reference type.

export interface Product {
  _id: string;
  _type: "product";
  name: string;
  slug: { current: string };
  images: string[];
  category: Category;
  subcategory?: string;
  weight?: string;
  purity?: string;
  makingChargeNote?: string;
  description?: string;
  price?: number;
  isEnquireOnly: boolean;
  occasions?: string[];
  isFeatured?: boolean;
  isNew?: boolean;
  createdAt: string;
}

export interface Category {
  _id: string;
  _type: "category";
  name: string;
  slug: { current: string };
  icon?: string;
  description?: string;
  image?: string;
  displayOrder: number;
  productCount?: number;
}

export interface Banner {
  _id: string;
  _type: "banner";
  title: string;
  subtitle?: string;
  image: string;
  ctaText?: string;
  ctaLink?: string;
  isActive: boolean;
  displayOrder: number;
}

export interface GoldRate {
  _id: string;
  _type: "goldRate";
  date: string;
  gold24k: number;
  gold22k: number;
  gold18k?: number;
  silver: number;
  source: "api" | "manual";
  lastUpdated: string;
}

export interface Testimonial {
  _id: string;
  _type: "testimonial";
  name: string;
  rating: number;
  text: string;
  date?: string;
  isVerified: boolean;
  isFeatured: boolean;
}

export interface Scheme {
  _id: string;
  _type: "scheme";
  name: string;
  description: string;
  tenure: number; // months
  monthlyAmount: number;
  benefits: string[];
  terms: string[];
  faq: SchemeQA[];
  isActive: boolean;
}

export interface SchemeQA {
  question: string;
  answer: string;
}

export interface Order {
  _id: string;
  _type: "order";
  orderId: string;
  customerName: string;
  phone: string;
  type: "custom" | "repair" | "purchase";
  status: OrderStatusKey;
  statusHistory: OrderStatusEntry[];
  notes?: string;
  createdAt: string;
}

export type OrderStatusKey =
  | "received"
  | "in-progress"
  | "quality-check"
  | "ready"
  | "delivered";

export interface OrderStatusEntry {
  status: OrderStatusKey;
  timestamp: string;
  note?: string;
}

export interface Enquiry {
  _id: string;
  _type: "enquiry";
  name: string;
  phone: string;
  email?: string;
  category?: string;
  message: string;
  product?: { _ref: string };
  createdAt: string;
  isRead: boolean;
}

export interface InstagramPost {
  _id: string;
  _type: "instagramPost";
  image: string;
  caption?: string;
  link?: string;
  displayOrder: number;
}

export interface SiteSettings {
  _id: string;
  _type: "siteSettings";
  shopName: string;
  address: string;
  phone: string;
  whatsapp: string;
  mapEmbedUrl?: string;
  hours: {
    weekdays: string;
    sunday: string;
    closed?: string;
  };
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  metaDescription?: string;
  announcementBar?: string;
}
