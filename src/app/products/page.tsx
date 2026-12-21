import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";
import { getCategories, getProducts } from "@/lib/catalogue";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "Browse FlowGuard Filters automotive filtration range: Air Filters, Oil Filters, Fuel Filters, and Cabin / AC Filters.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Automotive Filter Catalogue | FlowGuard Filters",
    description:
      "Explore FlowGuard Air, Oil, Fuel, and Cabin / AC filters. Search by part code or category.",
    url: "/products",
  },
};

interface ProductsPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const initialQuery = params.q?.trim() || "";
  const initialCategory = params.category?.trim() || "all";

  const [categories, initialProducts] = await Promise.all([
    getCategories(),
    getProducts({ q: initialQuery, categorySlug: initialCategory }),
  ]);

  return (
    <PublicShell>
      {/* Page Header */}
      <PageHeader
        eyebrow="FlowGuard Product Range"
        title="Automotive Filter Catalogue"
        description="Explore our Air, Oil, Fuel, and Cabin / AC filtration solutions. Search instantly by product name, SKU code, or filter category."
        imageSrc="/images/hero-3.jpg"
        imageAlt="FlowGuard automotive air, oil, fuel, and cabin filters"
      />

      {/* Catalogue Grid */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-neutral-500">
                Loading catalogue...
              </div>
            }
          >
            <ProductCatalogueClient
              initialProducts={initialProducts}
              categories={categories}
              initialQuery={initialQuery}
              initialCategory={initialCategory}
            />
          </Suspense>
        </div>
      </section>
    </PublicShell>
  );
}
