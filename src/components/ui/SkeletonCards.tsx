import React from "react";

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col border border-neutral-200 bg-white animate-pulse">
      <div className="h-[3px] w-full bg-neutral-200" />
      <div className="aspect-[4/3] w-full bg-neutral-200" />
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="h-3 w-20 bg-neutral-200" />
          <div className="h-3 w-12 bg-neutral-200" />
        </div>
        <div className="mt-2.5 h-4 w-4/5 bg-neutral-200" />
        <div className="mt-1.5 h-4 w-3/5 bg-neutral-200" />
        <div className="mt-3 h-3 w-full bg-neutral-100" />
        <div className="mt-1.5 h-3 w-5/6 bg-neutral-100" />
        <div className="mt-4 pt-3 border-t border-neutral-100">
          <div className="h-8 sm:h-9 w-full bg-neutral-200" />
        </div>
      </div>
    </div>
  );
}

export function CategoryCardSkeleton({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={
        dark
          ? "flex flex-col border-2 border-[#8B1218]/40 bg-white animate-pulse"
          : "flex flex-col border border-neutral-200 bg-white animate-pulse"
      }
    >
      <div className="aspect-[4/3] w-full bg-neutral-200" />
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="h-4 w-2/3 bg-neutral-200" />
        <div className="mt-2.5 h-3 w-full bg-neutral-100" />
        <div className="mt-1.5 h-3 w-4/5 bg-neutral-100" />
        <div className="mt-4 h-3 w-24 bg-neutral-200" />
      </div>
    </div>
  );
}

