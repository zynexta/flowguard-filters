import React from "react";
import { PublicShell } from "@/components/layout/PublicShell";
import { ProductCardSkeleton } from "@/components/ui/SkeletonCards";

export default function ProductsLoading() {
  return (
    <PublicShell>
      <div className="h-44 sm:h-48 w-full bg-[#171717] border-b-4 border-[#8B1218] animate-pulse" />
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="h-28 w-full border border-neutral-200 bg-[#F6F7F8] animate-pulse" />
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

