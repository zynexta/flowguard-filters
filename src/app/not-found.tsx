import React from "react";
import Link from "next/link";
import { ArrowLeft, PackageSearch } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";

export default function NotFound() {
  return (
    <PublicShell>
      <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center bg-[#171717] text-white">
          <PackageSearch className="h-8 w-8 text-[#8B1218]" />
        </div>
        <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#8B1218]">
          404 — Page Not Found
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
          Filter or Page Not Found
        </h1>
        <p className="mt-3 max-w-md text-sm text-neutral-600">
          The page or product you requested is unavailable. Browse our automotive filter catalogue or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-[#8B1218] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
          >
            Browse Products
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-neutral-300 px-6 py-3 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:border-neutral-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
