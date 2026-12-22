"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X, SlidersHorizontal, PackageSearch, Loader2, ChevronRight } from "lucide-react";
import type { CategoryDTO, ProductDTO } from "@/types/catalogue";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductCardSkeleton } from "@/components/ui/SkeletonCards";
import { cn } from "@/lib/utils";

interface ProductCatalogueClientProps {
  initialProducts: ProductDTO[];
  categories: CategoryDTO[];
  initialQuery: string;
  initialCategory: string;
}

const PAGE_SIZE = 24;

export function ProductCatalogueClient({
  initialProducts,
  categories,
  initialQuery,
  initialCategory,
}: ProductCatalogueClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "all");
  const [products, setProducts] = useState<ProductDTO[]>(initialProducts);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const checkCategoryScroll = () => {
    const el = categoryScrollRef.current;
    if (!el) return;
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    checkCategoryScroll();
    window.addEventListener("resize", checkCategoryScroll);
    return () => window.removeEventListener("resize", checkCategoryScroll);
  }, [categories]);

  const searchKey = searchParams.toString();
  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);

  if (prevSearchKey !== searchKey) {
    setPrevSearchKey(searchKey);
    const urlQ = searchParams.get("q") || "";
    const urlCat = searchParams.get("category") || "all";
    setQuery(urlQ);
    setSelectedCategory(urlCat);
    setVisibleCount(PAGE_SIZE);
  }

  // Query backend API in real time as user types or switches category
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (selectedCategory && selectedCategory !== "all") {
          params.set("category", selectedCategory);
        }
        const res = await fetch(`/api/products?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setProducts(data.products || []);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          console.error("Catalogue fetch error:", err);
        }
      } finally {
        setIsLoading(false);
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, selectedCategory]);

  const updateUrl = (nextQ: string, nextCat: string) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set("q", nextQ.trim());
    if (nextCat && nextCat !== "all") params.set("category", nextCat);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setVisibleCount(PAGE_SIZE);
    updateUrl(query, slug);
  };

  const handleClearFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setVisibleCount(PAGE_SIZE);
    router.replace("/products", { scroll: false });
  };

  const visibleProducts = useMemo(
    () => products.slice(0, visibleCount),
    [products, visibleCount]
  );

  const activeCategoryName = useMemo(() => {
    if (selectedCategory === "all") return "All Filter Categories";
    return categories.find((c) => c.slug === selectedCategory)?.name || "Category";
  }, [categories, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Control Bar */}
      <div className="border border-neutral-200 bg-[#F6F7F8] p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Instant Search Input */}
          <div className="relative flex-1 lg:max-w-lg">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const val = e.target.value;
                setQuery(val);
                setVisibleCount(PAGE_SIZE);
                updateUrl(val, selectedCategory);
              }}
              placeholder="Filter by name, FlowGuard code, OEM or Fleetguard no..."
              aria-label="Filter products"
              className="h-11 w-full border border-neutral-300 bg-white pl-10 pr-10 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#8B1218] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setVisibleCount(PAGE_SIZE);
                  updateUrl("", selectedCategory);
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Result Count & Clear */}
          <div className="flex items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 font-semibold text-neutral-700">
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#8B1218]" />
              ) : (
                <SlidersHorizontal className="h-4 w-4 text-[#8B1218]" />
              )}
              <span>
                Showing <strong>{visibleProducts.length}</strong> of{" "}
                <strong>{products.length}</strong> product
                {products.length === 1 ? "" : "s"} in{" "}
                <span className="text-neutral-900">{activeCategoryName}</span>
              </span>
            </div>

            {(query || selectedCategory !== "all") && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1 border border-neutral-300 bg-white px-3 py-1.5 font-bold uppercase tracking-wider text-neutral-700 hover:border-[#8B1218] hover:text-[#8B1218] transition-colors"
              >
                <X className="h-3.5 w-3.5" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs (Horizontal scroll on mobile, wrapped on desktop) */}
        <div className="relative mt-4 border-t border-neutral-200 pt-4">
          <div
            ref={categoryScrollRef}
            onScroll={checkCategoryScroll}
            className="flex flex-nowrap gap-2 overflow-x-auto pb-1 pr-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0 sm:pr-0"
          >
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={cn(
                "shrink-0 whitespace-nowrap px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors border",
                selectedCategory === "all"
                  ? "border-[#8B1218] bg-[#8B1218] text-white"
                  : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900"
              )}
            >
              All Filters
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={cn(
                    "shrink-0 whitespace-nowrap px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors border",
                    active
                      ? "border-[#8B1218] bg-[#8B1218] text-white"
                      : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900"
                  )}
                >
                  {cat.name}
                  {typeof cat._count?.products === "number" && (
                    <span
                      className={cn(
                        "ml-2 font-mono text-[10px]",
                        active ? "text-white/80" : "text-neutral-400"
                      )}
                    >
                      ({cat._count.products})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {canScrollRight && (
            <button
              type="button"
              onClick={() =>
                categoryScrollRef.current?.scrollBy({ left: 160, behavior: "smooth" })
              }
              aria-label="Scroll categories right"
              className="sm:hidden absolute right-0 top-4 bottom-1 flex items-center bg-gradient-to-l from-[#F6F7F8] via-[#F6F7F8]/95 to-transparent pl-5 pr-0.5 text-[#8B1218]"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center border border-neutral-300 bg-white shadow-sm">
                <ChevronRight className="h-4 w-4 animate-pulse" />
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid, Loading Skeletons, or Empty State */}
      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {visibleCount < products.length && (
            <div className="flex flex-col items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex items-center gap-2 border border-neutral-900 bg-[#171717] px-8 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#8B1218] hover:border-[#8B1218] transition-colors"
              >
                Load More Products ({products.length - visibleCount} remaining)
              </button>
              <p className="text-xs text-neutral-500">
                Showing {visibleProducts.length} of {products.length} products
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="border border-dashed border-neutral-300 bg-[#F6F7F8] px-6 py-16 text-center">
          <PackageSearch className="mx-auto h-10 w-10 text-neutral-400" />
          <h3 className="mt-4 text-lg font-bold text-neutral-900">
            No matching FlowGuard filters found
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-neutral-600">
            We couldn&apos;t find any products matching your current search or category filter. Try clearing your filters or searching by part code.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-6 inline-flex items-center gap-2 bg-[#8B1218] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
          >
            View All Products
          </button>
        </div>
      )}
    </div>
  );
}
