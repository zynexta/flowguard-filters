"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, Loader2, PackageSearch } from "lucide-react";
import type { ProductDTO } from "@/types/catalogue";
import { cn } from "@/lib/utils";

interface ProductSearchBoxProps {
  variant?: "navbar" | "hero" | "mobile";
  placeholder?: string;
  onSelectResult?: () => void;
  className?: string;
  autoFocus?: boolean;
}

const SUGGESTED_QUERIES = [
  "FGO14000NN",
  "P559000",
  "LF14000NN",
  "FG-AF-001",
  "FG-WF-001",
];

export function ProductSearchBox({
  variant = "navbar",
  placeholder = "Search by FlowGuard code, OEM no. (P559000), or Fleetguard ref...",
  onSelectResult,
  className,
  autoFocus = false,
}: ProductSearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductDTO[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `/api/products?q=${encodeURIComponent(trimmed)}&limit=6`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data = await res.json();
          setResults(data.products || []);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          console.error("Search fetch failed:", err);
        }
      } finally {
        setIsLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setIsOpen(false);
    onSelectResult?.();
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
  };

  const isHero = variant === "hero";

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search
          className={cn(
            "pointer-events-none absolute left-3.5 text-neutral-400",
            isHero ? "h-5 w-5" : "h-4 w-4"
          )}
        />
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            setIsOpen(true);
            if (!val.trim()) {
              setResults([]);
              setIsLoading(false);
            }
          }}
          placeholder={placeholder}
          aria-label="Search automotive filters"
          className={cn(
            "w-full border bg-white text-neutral-900 placeholder:text-neutral-400 transition-colors focus:outline-none",
            isHero
              ? "h-13 rounded-none border-neutral-300 pl-11 pr-32 text-sm sm:text-base focus:border-[#8B1218]"
              : variant === "navbar"
              ? "h-10 rounded-none border-neutral-300 pl-9 pr-9 text-sm focus:border-[#8B1218]"
              : "h-10 rounded-none border-neutral-300 pl-9 pr-9 text-sm focus:border-[#8B1218]"
          )}
        />

        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className={cn(
              "absolute text-neutral-400 hover:text-neutral-900 transition-colors",
              isHero ? "right-24 p-1.5" : "right-2.5 p-1"
            )}
          >
            <X className="h-4 w-4" />
          </button>
        )}

        {isHero && (
          <button
            type="submit"
            className="absolute right-1.5 top-1.5 bottom-1.5 rounded-none bg-[#8B1218] px-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
          >
            Search
          </button>
        )}
      </form>

      {/* Dropdown results */}
      {isOpen && (query.trim().length > 0 || isHero) && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 border border-neutral-200 bg-white shadow-xl">
          {!query.trim() ? (
            <div className="p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                Popular Searches
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SUGGESTED_QUERIES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setQuery(term);
                      setIsOpen(true);
                    }}
                    className="border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 hover:border-[#8B1218] hover:text-[#8B1218] transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : isLoading ? (
            <div className="flex items-center justify-center gap-2 py-6 text-sm text-neutral-500">
              <Loader2 className="h-4 w-4 animate-spin text-[#8B1218]" />
              Searching FlowGuard catalogue...
            </div>
          ) : results.length > 0 ? (
            <div>
              <div className="border-b border-neutral-100 bg-neutral-50 px-3.5 py-2 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Matching Filters ({results.length})
                </span>
                <Link
                  href={`/products?q=${encodeURIComponent(query.trim())}`}
                  onClick={() => {
                    setIsOpen(false);
                    onSelectResult?.();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B1218] hover:underline"
                >
                  View all <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <ul className="divide-y divide-neutral-100 max-h-80 overflow-y-auto">
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => {
                        setIsOpen(false);
                        onSelectResult?.();
                      }}
                      className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-neutral-50 transition-colors"
                    >
                      <div className="relative h-11 w-11 shrink-0 border border-neutral-200 bg-neutral-100 overflow-hidden">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#8B1218]">
                            {product.code}
                          </span>
                          <span className="text-[11px] text-neutral-400">•</span>
                          <span className="text-[11px] font-medium text-neutral-500 truncate">
                            {product.category.name}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-neutral-900 truncate">
                          {product.name}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="px-4 py-6 text-center">
              <PackageSearch className="mx-auto h-7 w-7 text-neutral-300" />
              <p className="mt-2 text-sm font-semibold text-neutral-800">
                No filters found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-0.5 text-xs text-neutral-500">
                Try searching by part code (e.g. FG-AF-001) or filter type.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
