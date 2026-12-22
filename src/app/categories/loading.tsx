import React from "react";
import { PublicShell } from "@/components/layout/PublicShell";
import { CategoryCardSkeleton } from "@/components/ui/SkeletonCards";

export default function CategoriesLoading() {
  return (
    <PublicShell>
      <div className="h-44 sm:h-48 w-full bg-[#171717] border-b-4 border-[#8B1218] animate-pulse" />
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-8">
            {Array.from({ length: 4 }).map((_, idx) => (
              <CategoryCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

