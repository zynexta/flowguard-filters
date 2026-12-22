import React from "react";
import { PublicShell } from "@/components/layout/PublicShell";
import { ProductCardSkeleton } from "@/components/ui/SkeletonCards";

export default function ProductDetailLoading() {
  return (
    <PublicShell>
      <div className="h-12 w-full border-b border-neutral-200 bg-[#F6F7F8]" />
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 animate-pulse">
            <div className="lg:col-span-5">
              <div className="aspect-square w-full bg-neutral-200" />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <div className="h-6 w-32 bg-neutral-200" />
              <div className="h-10 w-3/4 bg-neutral-200" />
              <div className="h-4 w-48 bg-neutral-200" />
              <div className="h-24 w-full bg-neutral-100" />
              <div className="h-32 w-full bg-neutral-100" />
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-neutral-200 bg-[#F6F7F8] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-7 w-48 bg-neutral-200 animate-pulse" />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

