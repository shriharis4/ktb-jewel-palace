"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { NAVIGATION_LINKS, BUSINESS_INFO, CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import RateBadge from "./RateBadge";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-gold-700 text-white text-center text-[10px] sm:text-xs py-1.5 px-3 sm:px-4">
        <span className="font-medium line-clamp-1 sm:line-clamp-none">
          BIS Hallmark Certified ✦ Today&apos;s Gold Rate — Call for latest prices ✦ Gold Savings Schemes Available
        </span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gold-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
              <div className="flex flex-col min-w-0">
                <span className="font-display text-base sm:text-xl lg:text-2xl font-bold text-warm-gray-900 leading-tight truncate">
                  KTB Jewel Palace
                </span>
                <span className="text-[8px] sm:text-[10px] lg:text-xs text-gold-700 font-medium tracking-wide truncate">
                  RAICHUR&apos;S TRUSTED JEWELLER
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAVIGATION_LINKS.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.label === "Collections" && setMegaMenuOpen(true)}
                  onMouseLeave={() => setMegaMenuOpen(false)}
                >
                  <Link
                    href={link.href}
                    className="px-3 py-2 text-sm font-medium text-warm-gray-700 hover:text-gold-700 transition-colors rounded-md hover:bg-gold-50"
                  >
                    {link.label}
                  </Link>

                  {/* Mega Menu for Collections */}
                  {link.label === "Collections" && megaMenuOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white rounded-xl shadow-xl border border-gold-100 p-6 mt-1">
                      <div className="grid grid-cols-2 gap-3">
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/collections?category=${cat.slug}`}
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gold-50 transition-colors group"
                          >
                            <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center group-hover:bg-gold-200 transition-colors">
                              <span className="text-gold-700 text-sm">✦</span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-warm-gray-800">{cat.name}</p>
                              <p className="text-xs text-warm-gray-500">{cat.description}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <RateBadge />
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center gap-1.5 text-sm text-warm-gray-600 hover:text-gold-700 transition-colors"
              >
                <Phone size={14} />
                <span className="font-medium">Call</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to enquire about jewellery at KTB Jewel Palace.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gold-600 hover:bg-gold-700 text-white text-sm font-medium rounded-full transition-colors"
              >
                WhatsApp Us
              </a>
            </div>

            {/* Mobile Rate Badge + Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              <RateBadge />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 text-warm-gray-700 hover:text-gold-700 transition-colors"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
            mobileMenuOpen ? "max-h-[80vh] opacity-100 overflow-y-auto" : "max-h-0 opacity-0"
          )}
        >
          <nav className="px-3 pb-4 pt-2 border-t border-gold-100 bg-white">
            {NAVIGATION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 px-3 text-sm font-medium text-warm-gray-700 hover:text-gold-700 hover:bg-gold-50 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Category Links */}
            <div className="mt-3 pt-3 border-t border-warm-gray-100">
              <p className="px-3 text-[11px] font-semibold text-warm-gray-400 uppercase tracking-wider mb-2">
                Shop by Category
              </p>
              <div className="grid grid-cols-2 gap-1">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/collections?category=${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 px-3 text-xs sm:text-sm text-warm-gray-600 hover:text-gold-700 hover:bg-gold-50 rounded-lg transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Contact */}
            <div className="mt-3 pt-3 border-t border-warm-gray-100 flex gap-2">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-warm-gray-100 text-warm-gray-700 rounded-lg font-medium text-xs sm:text-sm"
              >
                <Phone size={16} /> Call Now
              </a>
              <a
                href={`https://www.google.com/maps/dir//KTB+Jewel+Palace,+Station+Road,+Raichur`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-warm-gray-100 text-warm-gray-700 rounded-lg font-medium text-xs sm:text-sm"
              >
                <MapPin size={16} /> Directions
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
