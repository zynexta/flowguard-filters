import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Layers } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { getCategories } from "@/lib/catalogue";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Filter Categories",
  description:
    "Browse FlowGuard Filters by automotive filter category: Air Filters, Oil Filters, Fuel Filters, and Cabin / AC Filters.",
  alternates: {
    canonical: "/categories",
  },
  openGraph: {
    title: "Automotive Filter Categories | FlowGuard Filters",
    description:
      "Explore Air Filters, Oil Filters, Fuel Filters, and Cabin / AC Filters from FlowGuard.",
    url: "/categories",
  },
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <PublicShell>
      {/* Header */}
      <PageHeader
        eyebrow="Filtration Systems"
        title="Product Categories"
        description="Select an automotive filtration category below to view available FlowGuard part numbers and specifications."
        imageSrc="/images/hero-1.jpg"
        imageAlt="FlowGuard precision pleated automotive air filter"
      />

      {/* Categories Grid */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {categories.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-8">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="group flex flex-col sm:flex-row border border-neutral-200 bg-white transition-all hover:border-[#8B1218] hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] sm:aspect-square sm:w-56 shrink-0 overflow-hidden bg-[#F7F7F7] border-b sm:border-b-0 sm:border-r border-neutral-100">
                    {cat.image ? (
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 224px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-neutral-300">
                        <Layers className="h-12 w-12" />
                      </div>
                    )}
                    <span className="absolute left-2 top-2 sm:left-3 sm:top-3 bg-[#171717] px-2 py-0.5 sm:px-2.5 sm:py-1 font-mono text-[10px] sm:text-[11px] font-bold text-white">
                      {cat._count?.products ?? 0} Products
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-6">
                    <div>
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#8B1218]">
                        FlowGuard Category
                      </span>
                      <h2 className="mt-1 text-base sm:text-2xl font-black tracking-tight text-neutral-900 group-hover:text-[#8B1218] transition-colors">
                        {cat.name}
                      </h2>
                      {cat.description && (
                        <p className="mt-1.5 sm:mt-3 line-clamp-2 sm:line-clamp-none text-xs sm:text-sm leading-relaxed text-neutral-600">
                          {cat.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-3 sm:mt-6 pt-3 sm:pt-4 border-t border-neutral-100 inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-neutral-900 group-hover:text-[#8B1218]">
                      <span className="truncate">Explore {cat.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-neutral-300 bg-[#F6F7F8] p-12 text-center">
              <p className="text-sm text-neutral-600">No categories available yet.</p>
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
