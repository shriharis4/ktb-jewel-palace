"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-2.5 sm:space-y-3">
      {/* Main Image */}
      <div className="relative aspect-square rounded-xl overflow-hidden bg-warm-gray-100">
        <Image
          src={images[activeIndex]}
          alt={productName}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {/* Thumbnails — click to view that image as the main photo */}
      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {images.map((img, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "relative aspect-square rounded-lg overflow-hidden bg-warm-gray-100 transition-all",
                index === activeIndex
                  ? "ring-2 ring-gold-500"
                  : "ring-1 ring-transparent hover:ring-gold-200 opacity-80 hover:opacity-100"
              )}
              aria-label={`View image ${index + 1} of ${productName}`}
              aria-current={index === activeIndex}
            >
              <Image
                src={img}
                alt={`${productName} - view ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 33vw, 16vw"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
