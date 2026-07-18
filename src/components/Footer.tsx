import Link from "next/link";
import { Phone, MapPin, Clock, Camera } from "lucide-react";
import { BUSINESS_INFO, CATEGORIES, NAVIGATION_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-warm-gray-900 text-warm-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
              KTB Jewel Palace
            </h3>
            <p className="text-gold-400 text-sm font-medium mb-3 sm:mb-4">
              Raichur&apos;s Most Trusted Jeweller
            </p>
            <p className="text-sm text-warm-gray-400 leading-relaxed mb-3 sm:mb-4">
              Gold, Diamond & Silver Jewellery. Traditional, Modern & Dubai-style designs.
              BIS Hallmark Certified. Trusted by 2000+ families.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-gold-400 text-sm">★</span>
                ))}
              </div>
              <span className="text-sm text-warm-gray-400">
                {BUSINESS_INFO.googleRating}/5 ({BUSINESS_INFO.reviewCount} reviews)
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3 sm:mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-warm-gray-400 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/testimonials"
                  className="text-sm text-warm-gray-400 hover:text-gold-400 transition-colors"
                >
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3 sm:mb-4">
              Collections
            </h4>
            <ul className="space-y-2 sm:space-y-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/collections?category=${cat.slug}`}
                    className="text-sm text-warm-gray-400 hover:text-gold-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3 sm:mb-4">
              Visit Us
            </h4>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex gap-3">
                <MapPin size={18} className="text-gold-400 shrink-0 mt-0.5" />
                <p className="text-sm text-warm-gray-400 leading-relaxed">
                  {BUSINESS_INFO.address}
                  <br />
                  <span className="text-warm-gray-500 text-xs">({BUSINESS_INFO.landmark})</span>
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-gold-400 shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="text-sm text-warm-gray-400 hover:text-gold-400 transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Clock size={18} className="text-gold-400 shrink-0" />
                <div className="text-sm text-warm-gray-400">
                  <p>Mon–Sat: {BUSINESS_INFO.hours.weekdays}</p>
                  <p>Sunday: {BUSINESS_INFO.hours.sunday}</p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <Camera size={18} className="text-gold-400 shrink-0" />
                <a
                  href={`https://www.instagram.com/${BUSINESS_INFO.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-warm-gray-400 hover:text-gold-400 transition-colors"
                >
                  @{BUSINESS_INFO.instagram}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-warm-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-warm-gray-500 text-center">
            © {new Date().getFullYear()} KTB Jewel Palace, Raichur. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs text-warm-gray-500 hover:text-warm-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-warm-gray-500 hover:text-warm-gray-300 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
