"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BannerSlide {
  title: string;
  subtitle?: string;
  image: string;
  ctaText?: string;
  ctaLink?: string;
}

interface HeroBannerProps {
  slides: BannerSlide[];
}

export default function HeroBanner({ slides }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isPaused, next, slides.length]);

  if (slides.length === 0) return null;

  return (
    <section
      className="relative w-full h-[38vw] min-h-[190px] max-h-[280px] sm:h-[45vh] sm:max-h-none lg:h-[70vh] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured collections"
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-in-out",
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
          aria-roledescription="slide"
          aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.title}`}
          aria-hidden={index !== current}
        >
          {/* Image */}
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="100vw"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
              <div className="max-w-[85%] sm:max-w-lg">
                <h2 className="font-display text-base sm:text-3xl lg:text-5xl font-bold text-white mb-1 sm:mb-3 leading-tight line-clamp-2">
                  {slide.title}
                </h2>
                {slide.subtitle && (
                  <p className="hidden sm:block text-base lg:text-lg text-warm-gray-200 mb-6">
                    {slide.subtitle}
                  </p>
                )}
                {slide.ctaText && slide.ctaLink && (
                  <Link
                    href={slide.ctaLink}
                    className="inline-flex items-center px-3 sm:px-6 py-1.5 sm:py-3 bg-gold-600 hover:bg-gold-700 text-white font-medium rounded-full transition-colors text-[11px] sm:text-sm"
                  >
                    {slide.ctaText}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-1.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-1 sm:p-2 bg-white/20 backdrop-blur-sm hover:bg-white/40 rounded-full transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft size={14} className="sm:hidden text-white" />
            <ChevronLeft size={20} className="hidden sm:block text-white" />
          </button>
          <button
            onClick={next}
            className="absolute right-1.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-1 sm:p-2 bg-white/20 backdrop-blur-sm hover:bg-white/40 rounded-full transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight size={14} className="sm:hidden text-white" />
            <ChevronRight size={20} className="hidden sm:block text-white" />
          </button>
        </>
      )}

      {/* Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 sm:gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={cn(
                "w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300",
                index === current ? "w-5 sm:w-6 bg-gold-400" : "bg-white/50 hover:bg-white/80"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
