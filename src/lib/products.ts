import { PLACEHOLDER_IMAGES } from "@/lib/constants";

export interface Product {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  images: string[];
  weight: string;
  purity: string;
  purityValue: string;
  makingChargeNote: string;
  description: string;
  occasions: string[];
  isNew?: boolean;
}

// Single source of truth for all demo products — used by the homepage,
// collections grid, and product detail page so the image/details shown
// on a product card always match what's shown after clicking through.
export const PRODUCTS: Record<string, Product> = {
  "lakshmi-gold-necklace": {
    slug: "lakshmi-gold-necklace",
    name: "Lakshmi Gold Necklace Set",
    category: "Gold Jewellery",
    categorySlug: "gold",
    images: [PLACEHOLDER_IMAGES.goldNecklace, PLACEHOLDER_IMAGES.templeNecklace, PLACEHOLDER_IMAGES.goldTextile],
    weight: "18-22 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Exquisite Lakshmi-motif gold necklace set featuring traditional South Indian temple design. Handcrafted by skilled artisans with intricate detailing. Comes with matching earrings. Perfect for weddings, festivals, and special occasions.",
    occasions: ["Festive", "Bridal", "Temple"],
    isNew: true,
  },
  "diamond-solitaire-ring": {
    slug: "diamond-solitaire-ring",
    name: "Diamond Solitaire Ring",
    category: "Diamond Jewellery",
    categorySlug: "diamond",
    images: [PLACEHOLDER_IMAGES.diamondRing, PLACEHOLDER_IMAGES.goldBracelet],
    weight: "3.5 grams (approx)",
    purity: "18K (750) Gold with VVS1 Diamond",
    purityValue: "18k",
    makingChargeNote: "Diamond pricing based on 4Cs (Cut, Clarity, Color, Carat). Certificate provided.",
    description: "Stunning diamond solitaire ring set in 18K white gold. Features a brilliant-cut diamond with exceptional sparkle. Ideal for engagements, anniversaries, or as a statement piece for daily wear.",
    occasions: ["Daily Wear", "Gifting"],
  },
  "silver-filigree-bangles": {
    slug: "silver-filigree-bangles",
    name: "Silver Filigree Bangles (Set of 4)",
    category: "Silver Jewellery",
    categorySlug: "silver",
    images: [PLACEHOLDER_IMAGES.silverBangles, PLACEHOLDER_IMAGES.goldBracelet],
    weight: "45 grams",
    purity: "Silver 925",
    purityValue: "silver-925",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Contemporary silver filigree bangles, set of 4, with intricate handcrafted detailing. Lightweight and comfortable for daily wear or festive occasions.",
    occasions: ["Daily Wear", "Festive"],
  },
  "bridal-kundan-set": {
    slug: "bridal-kundan-set",
    name: "Bridal Kundan Necklace Set",
    category: "Bridal Collection",
    categorySlug: "bridal",
    images: [PLACEHOLDER_IMAGES.bridalSet, PLACEHOLDER_IMAGES.goldNecklace, PLACEHOLDER_IMAGES.redGoldNecklace],
    weight: "65-75 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Exquisite Kundan bridal necklace set in 22K gold with uncut diamond-style stonework. Complete set includes necklace, earrings, and maang tikka — perfect for your wedding day.",
    occasions: ["Bridal"],
    isNew: true,
  },
  "temple-gold-haram": {
    slug: "temple-gold-haram",
    name: "Temple Gold Haram",
    category: "Temple Jewellery",
    categorySlug: "temple",
    images: [PLACEHOLDER_IMAGES.templeNecklace, PLACEHOLDER_IMAGES.goldTextile],
    weight: "35-40 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Traditional South Indian temple haram in 22K gold featuring intricate deity motifs. A statement piece for weddings and temple visits.",
    occasions: ["Temple", "Festive"],
  },
  "mens-cuban-link": {
    slug: "mens-cuban-link",
    name: "Men's Cuban Link Chain",
    category: "Men's Collection",
    categorySlug: "mens",
    images: [PLACEHOLDER_IMAGES.goldBracelet, PLACEHOLDER_IMAGES.goldNecklace],
    weight: "25-30 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Bold Cuban link chain in 22K gold, crafted for everyday confidence. A modern classic for the contemporary man.",
    occasions: ["Daily Wear"],
  },
  "ruby-gold-pendant": {
    slug: "ruby-gold-pendant",
    name: "Ruby & Gold Pendant Set",
    category: "Gold Jewellery",
    categorySlug: "gold",
    images: [PLACEHOLDER_IMAGES.redGoldNecklace, PLACEHOLDER_IMAGES.goldNecklace],
    weight: "12-15 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Elegant ruby and gold pendant set in 22K gold. A vibrant statement piece ideal for festive occasions and gifting.",
    occasions: ["Festive", "Gifting"],
    isNew: true,
  },
  "antique-gold-choker": {
    slug: "antique-gold-choker",
    name: "Antique Gold Choker",
    category: "Temple Jewellery",
    categorySlug: "temple",
    images: [PLACEHOLDER_IMAGES.goldTextile, PLACEHOLDER_IMAGES.templeNecklace],
    weight: "28-32 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Antique-finish gold choker with traditional temple-inspired detailing. A timeless piece for brides and festive wear.",
    occasions: ["Bridal", "Temple"],
  },
  "diamond-tennis-bracelet": {
    slug: "diamond-tennis-bracelet",
    name: "Diamond Tennis Bracelet",
    category: "Diamond Jewellery",
    categorySlug: "diamond",
    images: [PLACEHOLDER_IMAGES.goldBracelet, PLACEHOLDER_IMAGES.diamondRing],
    weight: "15 grams",
    purity: "18K (750) Gold with Diamonds",
    purityValue: "18k",
    makingChargeNote: "Diamond pricing based on 4Cs (Cut, Clarity, Color, Carat). Certificate provided.",
    description: "Classic diamond tennis bracelet set in 18K gold. A refined accessory suitable for daily wear or office settings.",
    occasions: ["Daily Wear", "Office Wear"],
    isNew: true,
  },
  "gold-jhumka-earrings": {
    slug: "gold-jhumka-earrings",
    name: "Gold Jhumka Earrings",
    category: "Gold Jewellery",
    categorySlug: "gold",
    images: [PLACEHOLDER_IMAGES.goldNecklace, PLACEHOLDER_IMAGES.templeNecklace],
    weight: "8-10 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Traditional gold jhumka earrings with delicate bead work. Versatile for festive and daily wear.",
    occasions: ["Festive", "Daily Wear"],
  },
  "silver-anklet-pair": {
    slug: "silver-anklet-pair",
    name: "Silver Anklet Pair",
    category: "Silver Jewellery",
    categorySlug: "silver",
    images: [PLACEHOLDER_IMAGES.silverBangles, PLACEHOLDER_IMAGES.goldBracelet],
    weight: "25 grams",
    purity: "Silver 925",
    purityValue: "silver-925",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Elegant pair of silver anklets with fine detailing. Comfortable for daily wear and traditional occasions.",
    occasions: ["Daily Wear", "Bridal"],
  },
  "bridal-waist-chain": {
    slug: "bridal-waist-chain",
    name: "Bridal Gold Waist Chain",
    category: "Bridal Collection",
    categorySlug: "bridal",
    images: [PLACEHOLDER_IMAGES.bridalSet, PLACEHOLDER_IMAGES.goldTextile],
    weight: "50-60 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Traditional South Indian bridal waist chain (vaddanam) in 22K gold with temple-inspired design. Adjustable for a perfect fit.",
    occasions: ["Bridal"],
    isNew: true,
  },
  "diamond-nose-pin": {
    slug: "diamond-nose-pin",
    name: "Diamond Nose Pin",
    category: "Diamond Jewellery",
    categorySlug: "diamond",
    images: [PLACEHOLDER_IMAGES.diamondRing, PLACEHOLDER_IMAGES.goldBracelet],
    weight: "1.2 grams",
    purity: "18K (750) Gold with Diamond",
    purityValue: "18k",
    makingChargeNote: "Diamond pricing based on 4Cs (Cut, Clarity, Color, Carat). Certificate provided.",
    description: "Delicate diamond nose pin set in 18K gold. A subtle sparkle for daily wear or bridal occasions.",
    occasions: ["Daily Wear", "Bridal"],
  },
  "gold-baby-bangles": {
    slug: "gold-baby-bangles",
    name: "Gold Baby Bangles",
    category: "Kids' Jewellery",
    categorySlug: "kids",
    images: [PLACEHOLDER_IMAGES.goldNecklace, PLACEHOLDER_IMAGES.goldBracelet],
    weight: "4-6 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Delicate gold bangles designed for little ones. A cherished gift for birthdays and naming ceremonies.",
    occasions: ["Gifting"],
  },
  "mens-gold-bracelet": {
    slug: "mens-gold-bracelet",
    name: "Men's Gold Bracelet",
    category: "Men's Collection",
    categorySlug: "mens",
    images: [PLACEHOLDER_IMAGES.goldBracelet, PLACEHOLDER_IMAGES.goldNecklace],
    weight: "18-22 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Sturdy gold bracelet for men with a refined link design. Suited for daily wear and gifting.",
    occasions: ["Daily Wear"],
    isNew: true,
  },
  "temple-coin-necklace": {
    slug: "temple-coin-necklace",
    name: "Temple Coin Necklace",
    category: "Temple Jewellery",
    categorySlug: "temple",
    images: [PLACEHOLDER_IMAGES.templeNecklace, PLACEHOLDER_IMAGES.goldTextile],
    weight: "40-45 grams",
    purity: "22K (916) BIS Hallmark",
    purityValue: "22k",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Traditional temple coin necklace in 22K gold featuring Lakshmi coin motifs. Perfect for weddings and temple occasions.",
    occasions: ["Temple", "Bridal"],
  },
};

export const DEFAULT_PRODUCT: Product = {
  slug: "",
  name: "Gold Jewellery Piece",
  category: "Gold Jewellery",
  categorySlug: "gold",
  images: [PLACEHOLDER_IMAGES.goldNecklace, PLACEHOLDER_IMAGES.templeNecklace],
  weight: "15-20 grams",
  purity: "22K (916) BIS Hallmark",
  purityValue: "22k",
  makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
  description: "Beautiful handcrafted gold jewellery piece from KTB Jewel Palace. BIS Hallmark certified for purity assurance. Visit our showroom or enquire on WhatsApp for pricing and availability.",
  occasions: ["Festive", "Daily Wear"],
};

export function getProductBySlug(slug: string): Product {
  const product = PRODUCTS[slug];
  if (product) return product;
  return {
    ...DEFAULT_PRODUCT,
    slug,
    name: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
  };
}

export function getAllProducts(): Product[] {
  return Object.values(PRODUCTS);
}

export function getRelatedProducts(currentSlug: string, count = 4): Product[] {
  const all = getAllProducts().filter((p) => p.slug !== currentSlug);
  return all.slice(0, count);
}
