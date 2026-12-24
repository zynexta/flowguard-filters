import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { T } from "@/components/i18n/T";
import type { ProductDTO } from "@/types/catalogue";

interface ProductCardProps {
  product: ProductDTO;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-neutral-400 hover:shadow-md">
      {/* Top crimson accent line on hover */}
      <div className="h-[3px] w-full bg-neutral-100 transition-colors duration-200 group-hover:bg-[#8B1218]" />

      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-white border-b border-neutral-100"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 sm:left-3 sm:top-3 bg-[#171717] px-2 py-0.5 sm:px-2.5 sm:py-1 font-mono text-[10px] sm:text-[11px] font-bold tracking-wider text-white">
          {product.code}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          <span className="truncate text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#8B1218]">
            {product.category.name}
          </span>
          {product.isAvailable ? (
            <span className="inline-flex shrink-0 items-center gap-0.5 sm:gap-1 text-[10px] sm:text-[11px] font-medium text-emerald-700">
              <CheckCircle2 className="h-3 w-3" />
              <T k="card.inStock" />
            </span>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-0.5 sm:gap-1 text-[10px] sm:text-[11px] font-medium text-amber-700">
              <Clock className="h-3 w-3" />
              <T k="card.onOrder" />
            </span>
          )}
        </div>

        <h3 className="mt-1 sm:mt-1.5 min-h-[2.25rem] sm:min-h-[2.75rem] line-clamp-2 break-words text-sm sm:text-base font-bold leading-snug tracking-tight text-neutral-900 group-hover:text-[#8B1218] transition-colors">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className="mt-1 sm:mt-1.5 min-h-[2rem] sm:min-h-[2.5rem] line-clamp-2 flex-1 text-[11px] sm:text-sm leading-relaxed text-neutral-600">
          {product.shortDescription}
        </p>

        <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-neutral-100">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex w-full items-center justify-between bg-neutral-900 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#8B1218]"
          >
            <span><T k="card.viewDetails" /></span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
