"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/products/ProductCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { T } from "@/components/i18n/T";
import type { ProductDTO } from "@/types/catalogue";

interface FeaturedProductsRowProps {
  products: ProductDTO[];
}

export function FeaturedProductsRow({ products }: FeaturedProductsRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollHints = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollHints();
    window.addEventListener("resize", updateScrollHints);
    return () => window.removeEventListener("resize", updateScrollHints);
  }, [products]);

  const scrollByDirection = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.75, 280);
    container.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div>
      <ScrollReveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1218]">
            <T k="home.featured.eyebrow" />
          </span>
          <h2 className="mt-1 text-3xl font-black tracking-tight text-neutral-900">
            <T k="home.featured.title" />
          </h2>
        </div>

        <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-2.5">
          {products.length > 2 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByDirection("left")}
                disabled={!canScrollLeft}
                aria-label="Scroll featured filters left"
                className="inline-flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white text-neutral-800 hover:border-[#8B1218] hover:text-[#8B1218] disabled:opacity-40 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByDirection("right")}
                disabled={!canScrollRight}
                aria-label="Scroll featured filters right"
                className="inline-flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white text-neutral-800 hover:border-[#8B1218] hover:text-[#8B1218] disabled:opacity-40 transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#8B1218] transition-colors"
          >
            <T k="home.featured.viewAll" /> <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        </div>
      </ScrollReveal>

      {products.length === 0 ? (
        <div className="mt-8 border border-dashed border-neutral-300 bg-[#F6F7F8] p-10 text-center">
          <p className="text-sm text-neutral-600">
            No featured filters selected yet. Mark products as Featured in the Admin Dashboard.
          </p>
        </div>
      ) : (
      <div className="relative mt-8">
        <div
          ref={scrollRef}
          onScroll={updateScrollHints}
          className="flex snap-x snap-mandatory gap-3 sm:gap-5 overflow-x-auto pt-2 pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.06, 0.3),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-[calc(50%-6px)] sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)] shrink-0 snap-start flex [&>*]:w-full"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {/* Floating animated scroll hint arrows positioned over the product image area */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scrollByDirection("left")}
            aria-label="Previous featured filters"
            className="absolute left-1.5 top-20 sm:top-24 z-10 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center border border-neutral-300 bg-white/95 text-[#171717] shadow-md hover:border-[#8B1218] hover:text-[#8B1218] transition-colors"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        )}

        {canScrollRight && (
          <button
            type="button"
            onClick={() => scrollByDirection("right")}
            aria-label="More featured filters"
            className="absolute right-1.5 top-20 sm:top-24 z-10 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center border border-[#8B1218] bg-[#8B1218] text-white shadow-md hover:bg-[#680C11] transition-colors"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 animate-pulse" />
          </button>
        )}
      </div>
      )}
    </div>
  );
}
