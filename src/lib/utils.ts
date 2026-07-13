/**
 * Merge class names, filtering out falsy values
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Format price in Indian Rupees
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format price per gram display
 */
export function formatRatePerGram(amount: number): string {
  return `₹${new Intl.NumberFormat("en-IN").format(Math.round(amount))}/g`;
}

/**
 * Generate WhatsApp click-to-chat URL
 */
export function getWhatsAppUrl(phone: string, message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

/**
 * Generate WhatsApp URL for product enquiry
 */
export function getProductEnquiryWhatsAppUrl(productName: string): string {
  const message = `Hi, I'm interested in "${productName}" from KTB Jewel Palace. Could you share more details?`;
  return getWhatsAppUrl("918123535300", message);
}

/**
 * Validate Indian mobile phone number (10 digits, starting with 6-9)
 */
export function validateIndianPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-\+]/g, "");
  // With country code
  if (cleaned.startsWith("91") && cleaned.length === 12) {
    return /^91[6-9]\d{9}$/.test(cleaned);
  }
  // Without country code
  return /^[6-9]\d{9}$/.test(cleaned);
}

/**
 * Validate email address
 */
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Calculate 22K gold rate from 24K rate
 */
export function calculate22kFrom24k(rate24k: number): number {
  return Math.round(rate24k * (22 / 24));
}

/**
 * Calculate 18K gold rate from 24K rate
 */
export function calculate18kFrom24k(rate24k: number): number {
  return Math.round(rate24k * (18 / 24));
}

/**
 * Format date for display
 */
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

/**
 * Format date and time for display
 */
export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}

/**
 * Generate Google Maps directions URL
 */
export function getDirectionsUrl(): string {
  return "https://www.google.com/maps/dir//KTB+Jewel+Palace,+Station+Road,+Raichur,+Karnataka+584101";
}

/**
 * Slugify a string
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim();
}
