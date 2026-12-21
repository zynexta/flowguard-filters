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
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="group flex flex-col sm:flex-row border border-neutral-200 bg-white transition-all hover:border-[#D71920] hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] sm:aspect-square sm:w-56 shrink-0 overflow-hidden bg-[#F7F7F7] border-b sm:border-b-0 sm:border-r border-neutral-100">
                    {cat.image ? (
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 224px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-neutral-300">
                        <Layers className="h-12 w-12" />
                      </div>
                    )}
                    <span className="absolute left-3 top-3 bg-[#171717] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                      {cat._count?.products ?? 0} Products
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#D71920]">
                        FlowGuard Category
                      </span>
                      <h2 className="mt-1 text-2xl font-black tracking-tight text-neutral-900 group-hover:text-[#D71920] transition-colors">
                        {cat.name}
                      </h2>
                      {cat.description && (
                        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                          {cat.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-neutral-100 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-900 group-hover:text-[#D71920]">
                      <span>Explore {cat.name}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
