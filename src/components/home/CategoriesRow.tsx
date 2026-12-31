"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { T } from "@/components/i18n/T";
import type { CategoryDTO } from "@/types/catalogue";

interface CategoriesRowProps {
  categories: CategoryDTO[];
}

export function CategoriesRow({ categories }: CategoriesRowProps) {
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
  }, [categories]);

  const scrollByDirection = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.65, 320);
    container.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  if (categories.length === 0) {
    return (
      <div className="mt-8 border border-dashed border-white/20 bg-white/5 p-10 text-center">
        <p className="text-sm text-neutral-300">
          No product categories available yet. Add categories from the Admin Dashboard.
        </p>
      </div>
    );
  }

  const isScrollable = categories.length > 6;

  return (
    <div className="relative mt-8 sm:mt-10">
      <div
        ref={scrollRef}
        onScroll={updateScrollHints}
        className="grid grid-cols-2 gap-3 pt-1.5 pb-3 sm:grid-cols-3 sm:gap-4 xl:flex xl:flex-nowrap xl:gap-4 xl:overflow-x-auto xl:pt-2 xl:pb-4 xl:snap-x xl:snap-mandatory xl:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((cat, idx) => {
          const count = cat._count?.products ?? 0;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.06, 0.36),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex ${
                isScrollable
                  ? "xl:w-[calc((100%-80px)/6)] xl:shrink-0 xl:snap-start"
                  : "xl:flex-1 xl:min-w-0"
              }`}
            >
              <Link
                href={`/products?category=${cat.slug}`}
                className="group flex w-full flex-col border-2 border-[#8B1218] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#C41E27] hover:shadow-[0_0_24px_rgba(139,18,24,0.45)]"
              >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-white border-b border-neutral-100">
                {cat.image && (
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 17vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <span className="absolute right-2 top-2 bg-[#171717]/90 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                  {count} {count === 1 ? "Item" : "Items"}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <h3 className="text-sm sm:text-[15px] font-bold leading-snug text-neutral-900 group-hover:text-[#8B1218] transition-colors">
                  {cat.name}
                </h3>
                {cat.description && (
                  <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-neutral-600">
                    {cat.description}
                  </p>
                )}
                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#8B1218]">
                  <T k="home.categories.explore" /> <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Desktop-only scroll arrows shown automatically when > 6 categories exist */}
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scrollByDirection("left")}
          aria-label="Previous categories"
          className="hidden xl:inline-flex absolute left-1.5 top-20 z-10 h-9 w-9 items-center justify-center border border-neutral-300 bg-white/95 text-[#171717] shadow-md hover:border-[#8B1218] hover:text-[#8B1218] transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {canScrollRight && (
        <button
          type="button"
          onClick={() => scrollByDirection("right")}
          aria-label="More categories"
          className="hidden xl:inline-flex absolute right-1.5 top-20 z-10 h-9 w-9 items-center justify-center border border-[#8B1218] bg-[#8B1218] text-white shadow-md hover:bg-[#680C11] transition-colors"
        >
          <ChevronRight className="h-5 w-5 animate-pulse" />
        </button>
      )}
    </div>
  );
}

