"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { cn, formatPrice, getProductEnquiryWhatsAppUrl } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  slug: string;
  image: string;
  category: string;
  categorySlug?: string;
  weight?: string;
  purity?: string;
  price?: number;
  isEnquireOnly?: boolean;
  isNew?: boolean;
}

export default function ProductCard({
  name,
  slug,
  image,
  category,
  weight,
  purity,
  price,
  isEnquireOnly = true,
  isNew = false,
}: ProductCardProps) {
  return (
    <div className="group relative bg-white rounded-xl border border-warm-gray-100 overflow-hidden hover:shadow-lg hover:border-gold-200 transition-all duration-300">
      {/* Image */}
      <Link href={`/collections/${slug}`} className="block relative aspect-square overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* New badge */}
        {isNew && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-gold-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
            New
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="p-2.5 sm:p-4">
        {/* Category tag */}
        <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-700 bg-gold-50 px-2 py-0.5 rounded-full">
          {category}
        </span>

        {/* Name */}
        <Link href={`/collections/${slug}`}>
          <h3 className="mt-2 text-sm font-medium text-warm-gray-800 line-clamp-2 group-hover:text-gold-700 transition-colors">
            {name}
          </h3>
        </Link>

        {/* Details */}
        <div className="mt-2 flex items-center gap-2 text-xs text-warm-gray-500">
          {purity && <span>{purity}</span>}
          {purity && weight && <span>•</span>}
          {weight && <span>{weight}</span>}
        </div>

        {/* Price / Enquire */}
        <div className="mt-3 flex items-center justify-between">
          {isEnquireOnly || !price ? (
            <span className="text-xs font-medium text-warm-gray-500 italic">
              Enquire for Price
            </span>
          ) : (
            <span className="text-sm font-bold text-warm-gray-800">
              {formatPrice(price)}
            </span>
          )}

          <a
            href={getProductEnquiryWhatsAppUrl(name)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
              "bg-green-50 text-green-700 hover:bg-green-100"
            )}
            aria-label={`Enquire about ${name} on WhatsApp`}
          >
            <MessageCircle size={12} />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </div>
  );
}
