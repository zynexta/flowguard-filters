import React from "react";
import { PublicShell } from "@/components/layout/PublicShell";
import { CategoryCardSkeleton, ProductCardSkeleton } from "@/components/ui/SkeletonCards";

export default function HomeLoading() {
  return (
    <PublicShell>
      {/* Hero Skeleton */}
      <div className="h-[600px] sm:h-[560px] lg:h-[640px] w-full bg-[#171717] animate-pulse" />

      {/* Search Strip Skeleton */}
      <div className="border-b border-neutral-200 bg-[#F6F7F8] py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="h-13 w-full bg-white border border-neutral-200 animate-pulse" />
        </div>
      </div>

      {/* Categories Dark Section Skeleton */}
      <section className="border-y-2 border-[#8B1218] bg-carbon-diagonal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-8 w-56 bg-white/10 animate-pulse" />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <CategoryCardSkeleton key={idx} dark />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Skeleton */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-8 w-52 bg-neutral-200 animate-pulse" />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

