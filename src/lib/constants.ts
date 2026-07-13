export const BUSINESS_INFO = {
  name: "KTB Jewel Palace",
  tagline: "Raichur's Most Trusted Jewellery Destination",
  address:
    "MPL No 1, 1-121, Station Road, Uday Nagar, Azad Nagar, Raichur, Karnataka – 584101, India",
  landmark: "Beside Indian Petrol Pump",
  phone: "+91 8123535300",
  whatsappNumber: "918123535300",
  email: "info@ktbjewelpalace.com",
  mapUrl:
    "https://www.google.com/maps/place/KTB+Jewel+Palace/@16.2076,77.3553,17z",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.5!2d77.3553!3d16.2076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sKTB+Jewel+Palace!5e0!3m2!1sen!2sin!4v1",
  hours: {
    weekdays: "10:00 AM – 9:00 PM",
    sunday: "10:00 AM – 8:00 PM",
    closed: "Open all days",
  },
  googleRating: 4.9,
  reviewCount: "2000+",
  establishedYear: 2020,
  instagram: "ktbjewelpalace",
  gst: "Registered Partnership",
} as const;

export const CATEGORIES = [
  { name: "Gold Jewellery", slug: "gold", icon: "gem", description: "Chains, bangles, necklaces & more in 22K/24K gold" },
  { name: "Diamond Jewellery", slug: "diamond", icon: "diamond", description: "Rings, pendants & studded collections" },
  { name: "Silver Jewellery", slug: "silver", icon: "sparkles", description: "Contemporary & traditional silver pieces" },
  { name: "Bridal Collection", slug: "bridal", icon: "heart", description: "Complete bridal sets for your special day" },
  { name: "Temple Jewellery", slug: "temple", icon: "crown", description: "Traditional South Indian temple designs" },
  { name: "Men's Collection", slug: "mens", icon: "user", description: "Chains, rings & bracelets for men" },
  { name: "Kids' Jewellery", slug: "kids", icon: "baby", description: "Delicate pieces for little ones" },
] as const;

export const NAVIGATION_LINKS = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Bridal", href: "/bridal" },
  { label: "Gold Schemes", href: "/schemes" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Track Order", href: "/track" },
] as const;

export const OCCASIONS = [
  { name: "Bridal", slug: "bridal" },
  { name: "Daily Wear", slug: "daily-wear" },
  { name: "Festive", slug: "festive" },
  { name: "Temple", slug: "temple" },
  { name: "Office Wear", slug: "office-wear" },
  { name: "Gifting", slug: "gifting" },
] as const;

export const PURITY_OPTIONS = [
  { label: "24K (999)", value: "24k" },
  { label: "22K (916)", value: "22k" },
  { label: "18K (750)", value: "18k" },
  { label: "14K (585)", value: "14k" },
  { label: "Silver 925", value: "silver-925" },
] as const;

export const GOLD_RATE_API_URL = "https://drhint.com/api/public/hooks/gold-rates";

export const TRUST_BADGES = [
  { title: "BIS Hallmark Certified", description: "Every piece certified for purity", icon: "shield-check" },
  { title: "4.9★ Google Rating", description: "Trusted by 2000+ customers", icon: "star" },
  { title: "Established Trust", description: "Your family jeweller in Raichur", icon: "award" },
  { title: "Buyback & Exchange", description: "Fair value, no questions asked", icon: "refresh-cw" },
  { title: "Gold Savings Schemes", description: "Flexible monthly savings plans", icon: "piggy-bank" },
] as const;

export const ORDER_STATUSES = [
  { key: "received", label: "Order Received", description: "We have received your order/item" },
  { key: "in-progress", label: "In Progress", description: "Craftsmen are working on your piece" },
  { key: "quality-check", label: "Quality Check", description: "Undergoing final quality inspection" },
  { key: "ready", label: "Ready for Pickup", description: "Your piece is ready! Visit us to collect" },
  { key: "delivered", label: "Delivered", description: "Successfully delivered to you" },
] as const;

export const PLACEHOLDER_IMAGES = {
  herobridal: "https://images.unsplash.com/photo-1610117238813-904345076a67?w=1920&q=80",
  heroBridePortrait: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1920&q=80",
  goldNecklace: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
  templeNecklace: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800&q=80",
  goldBracelet: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
  redGoldNecklace: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
  silverBangles: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&q=80",
  diamondRing: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
  bridalSet: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800&q=80",
  goldTextile: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80",
  jewelleryShowroom: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=800&q=80",
  indianBride: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=80",
} as const;
