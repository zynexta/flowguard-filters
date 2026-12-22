"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroSlide {
  id: number;
  image: string;
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "/images/hero-1.jpg",
    eyebrow: "PRECISION AUTOMOTIVE FILTRATION",
    headline: "ENGINEERED FOR PURE PERFORMANCE.",
    description:
      "Precision-pleated air, oil, fuel, and cabin filtration crafted to protect modern powertrains in every driving condition.",
    ctaLabel: "EXPLORE PRODUCTS",
    ctaHref: "/products",
  },
  {
    id: 2,
    image: "/images/hero-2.jpg",
    eyebrow: "HEAVY-DUTY ENGINE PROTECTION",
    headline: "BUILT TO PROTECT EVERY MILE.",
    description:
      "Resilient multi-layer media and precision-machined seals engineered for sustained flow and engine longevity.",
    ctaLabel: "VIEW OUR RANGE",
    ctaHref: "/products",
  },
  {
    id: 3,
    image: "/images/hero-3.jpg",
    eyebrow: "QUALITY FILTRATION FOR A CLEANER TOMORROW",
    headline: "THE BENCHMARK IN CLEAN FILTRATION.",
    description:
      "Dependable filtration solutions across passenger and commercial fleets, backed by FlowGuard standards.",
    ctaLabel: "DISCOVER FLOWGUARD",
    ctaHref: "/about",
  },
  {
    id: 4,
    image: "/images/hero-4.jpg",
    eyebrow: "PURE WATER FILTRATION SYSTEMS",
    headline: "CLEAN WATER. BUILT TO LAST.",
    description:
      "Inline T33, PP sediment, CTO carbon block, GAC, and pleated water filter cartridges for residential and commercial purification.",
    ctaLabel: "EXPLORE WATER FILTERS",
    ctaHref: "/products?category=inline-water-filter-cartridges",
  },
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const slide = SLIDES[current];

  return (
    <section
      aria-label="FlowGuard featured showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#171717] text-white"
    >
      <div className="relative flex flex-col sm:block min-h-[600px] sm:min-h-0 sm:h-[560px] lg:h-[640px] w-full">
        {/* Mobile 16:9 Showcase Image (shown below copy on mobile, un-cropped) */}
        <div className="order-2 relative aspect-[16/9] w-full overflow-hidden bg-[#141416] mb-16 sm:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`mobile-img-${slide.id}`}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.headline}
                fill
                priority
                sizes="100vw"
                className="object-cover object-right"
              />
              <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#171717] to-transparent" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop Full-Bleed Background Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0.35, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="hidden sm:block absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.headline}
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
            {/* High-contrast dark directional scrim for crisp readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/70 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Left Content Overlay (First on mobile, overlaid on desktop) */}
        <div className="order-1 relative z-10 mx-auto flex flex-1 sm:h-full max-w-7xl items-center px-4 pt-8 pb-4 sm:py-0 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${slide.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="flex flex-col items-start text-left"
              >
                <div className="inline-flex items-center border-l-4 border-[#8B1218] pl-3 py-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#BFC0C2]">
                    {slide.eyebrow}
                  </span>
                </div>

                <h1 className="mt-3 text-2xl font-black uppercase tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
                  {slide.headline}
                </h1>

                <p className="mt-3.5 max-w-md text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {slide.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={slide.ctaHref}
                    className="inline-flex items-center gap-2 bg-[#8B1218] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#680C11]"
                  >
                    {slide.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 border border-[#BFC0C2]/50 bg-black/40 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-[#171717]"
                  >
                    Enquire Now
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Controls: Pagination Indicators & Manual Arrows */}
        <div className="absolute bottom-6 left-0 right-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Indicators */}
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Slide selector">
            {SLIDES.map((s, idx) => {
              const active = idx === current;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to slide ${idx + 1}: ${s.headline}`}
                  onClick={() => setCurrent(idx)}
                  className={cn(
                    "h-1.5 transition-all duration-300",
                    active ? "w-10 bg-[#8B1218]" : "w-5 bg-white/40 hover:bg-white/75"
                  )}
                />
              );
            })}
            <span className="ml-2 font-mono text-xs text-neutral-300">
              0{current + 1} / 0{SLIDES.length}
            </span>
          </div>

          {/* Prev / Next Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center border border-white/25 bg-black/50 text-white backdrop-blur-xs transition-colors hover:border-[#8B1218] hover:bg-[#8B1218]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center border border-white/25 bg-black/50 text-white backdrop-blur-xs transition-colors hover:border-[#8B1218] hover:bg-[#8B1218]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
