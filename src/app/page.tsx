import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  History,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { FeaturedProductsRow } from "@/components/home/FeaturedProductsRow";
import { ProductSearchBox } from "@/components/products/ProductSearchBox";
import { ProductCard } from "@/components/products/ProductCard";
import { getCategories, getFeaturedProducts, getProducts } from "@/lib/catalogue";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/constants";

export const dynamic = "force-dynamic";

function EngineIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 10V7h8v3h2.5l1.5 2v4h-2v2H8l-2-2H4v-6h3Z" />
      <path d="M10 4h4" />
      <path d="M12 4v3" />
      <path d="M2 11v4" />
      <path d="M22 12v3" />
    </svg>
  );
}

const WHY_CHOOSE = [
  {
    icon: ShieldCheck,
    title: "Maximum Engine Protection",
    description:
      "High-efficiency filtration that traps harmful contaminants and keeps your engine safe.",
  },
  {
    icon: EngineIcon,
    title: "Improved Engine Performance",
    description:
      "Ensures clean oil flow for smoother operation, better efficiency and consistent power.",
  },
  {
    icon: History,
    title: "Extended Service Intervals",
    description:
      "Durable, high-capacity media designed to deliver long-lasting filtration and performance.",
  },
  {
    icon: Layers,
    title: "Reliable for All Applications",
    description:
      "Built to meet the demands of passenger, commercial, heavy-duty engines and water purification systems.",
  },
];

const WHOLESALE_STEPS = [
  {
    step: "01",
    title: "Share Part Code or Specs",
    description:
      "Send your OEM reference, FlowGuard code (FG-AF / FG-WF), or required cartridge dimensions.",
  },
  {
    step: "02",
    title: "Confirm Stock & Trade Pricing",
    description:
      "Our Dubai desk verifies warehouse availability and prepares competitive wholesale pricing.",
  },
  {
    step: "03",
    title: "Fast UAE & GCC Dispatch",
    description:
      "Dependable order fulfillment from Muhaisanah Fourth for workshops, fleets, and water partners.",
  },
];

const FEATURED_WATER_CODES = new Set([
  "FG-WF-001",
  "FG-WF-002",
  "FG-WF-007",
  "FG-WF-018 SET",
]);

export default async function HomePage() {
  const [categories, featuredProducts, allWaterFilters] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
    getProducts({ categorySlug: "inline-water-filter-cartridges" }),
  ]);

  const featuredWaterFilters = allWaterFilters
    .filter((p) => FEATURED_WATER_CODES.has(p.code))
    .slice(0, 4);

  const whatsappUrl = buildWhatsAppUrl(
    "Hello FlowGuard Filters, I would like to request product information and availability."
  );

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    name: COMPANY_INFO.brandName,
    legalName: COMPANY_INFO.legalName,
    slogan: COMPANY_INFO.tagline,
    telephone: COMPANY_INFO.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY_INFO.building}, Plot Number ${COMPANY_INFO.plotNumber}`,
      addressLocality: COMPANY_INFO.location,
    },
  };

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      {/* 1. Full-Width Hero Carousel */}
      <HeroCarousel />

      {/* 2. Prominent Instant Product Search Bar */}
      <section className="border-b border-neutral-200 bg-[#F6F7F8] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B1218]">
                Instant Catalogue Lookup
              </span>
              <h2 className="mt-0.5 text-lg font-bold tracking-tight text-neutral-900">
                Find Your FlowGuard Filter
              </h2>
            </div>
            <div className="w-full md:max-w-xl">
              <ProductSearchBox
                variant="hero"
                placeholder="Search by filter name, part code (e.g. FG-AF-001), or category..."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Concise Brand Introduction */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block border-l-4 border-[#8B1218] pl-3 text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">
                About FlowGuard Filters
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
                Quality Filtration For A Cleaner Tomorrow
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                Supplied by <strong className="text-neutral-900">{COMPANY_INFO.legalName}</strong>,
                FlowGuard Filters delivers dependable automotive filtration across air, oil, fuel,
                and cabin AC systems. Every unit is packaged and inspected for consistent fitment
                and reliable protection in passenger and heavy-duty vehicles.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "Air, Oil, Fuel & Cabin AC Range",
                  "Passenger & Commercial Applications",
                  "Consistent Sealing & Media Integrity",
                  "Direct Enquiry & Part Verification",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm font-medium text-neutral-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8B1218]" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 bg-[#171717] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#8B1218] transition-colors"
                >
                  Browse Full Catalogue
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-neutral-300 px-6 py-3 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:border-neutral-900 transition-colors"
                >
                  Brand Overview
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative border border-neutral-200 bg-[#F6F7F8] p-4 sm:p-6">
                <div className="absolute -top-3 left-6 bg-[#8B1218] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                  Official Brand Packaging
                </div>
                <div className="relative aspect-[16/11] w-full overflow-hidden border border-neutral-200 bg-white">
                  <Image
                    src="/images/flowguard-packaging.jpg"
                    alt="FlowGuard Filters Official Packaging Identity"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-2"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product Category Highlights */}
      <section className="border-y-2 border-[#8B1218] bg-carbon-diagonal py-16 lg:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1218]">
                Filtration Systems
              </span>
              <h2 className="mt-1 text-3xl font-black tracking-tight text-white">
                Product Categories
              </h2>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-200 hover:text-white transition-colors"
            >
              View All Categories <ArrowRight className="h-4 w-4 text-[#8B1218]" />
            </Link>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
            {categories.map((cat) => {
              const count = cat._count?.products ?? 0;
              return (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="group flex flex-col border-2 border-[#8B1218] bg-white transition-all hover:border-[#A3161D] hover:shadow-[0_0_24px_rgba(139,18,24,0.35)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F7F7] border-b border-neutral-100">
                    {cat.image && (
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute right-2 top-2 bg-[#171717]/90 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                      {count} {count === 1 ? "Item" : "Items"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <h3 className="text-sm sm:text-[15px] font-bold leading-snug text-neutral-900 group-hover:text-[#8B1218] transition-colors">
                      {cat.name}
                    </h3>
                    {cat.description && (
                      <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-neutral-600">
                        {cat.description}
                      </p>
                    )}
                    <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#8B1218]">
                      Explore Range <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Products */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FeaturedProductsRow products={featuredProducts} />
        </div>
      </section>

      {/* 5b. Featured Water Filtration Cartridges */}
      {featuredWaterFilters.length > 0 && (
        <section className="border-t border-neutral-200 bg-[#F6F7F8] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1218]">
                  Water Purification
                </span>
                <h2 className="mt-1 text-3xl font-black tracking-tight text-neutral-900">
                  Inline Water Filter Cartridges
                </h2>
              </div>
              <Link
                href="/products?category=inline-water-filter-cartridges"
                className="inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#8B1218] transition-colors"
              >
                View All Water Filters <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {featuredWaterFilters.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Why Choose FlowGuard (Dark Contrast Section) */}
      <section className="bg-carbon-diagonal py-16 lg:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1218]">
              Performance &amp; Reliability
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Why Choose FlowGuard Filters
            </h2>
            <p className="mt-3 text-base text-neutral-300">
              Built around consistent filtration quality, durable sealing, and dependable support for automotive workshops and trade partners.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#1a1b1f] to-[#131417] p-6 transition-all duration-300 hover:border-[#9E151C] hover:shadow-[0_0_28px_rgba(139, 18, 24,0.22)]"
                >
                  {/* Subtle top-left red ambient glow on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(139, 18, 24,0.22),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative z-10">
                    {/* Red gradient rounded-square icon badge */}
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-[#A3161D] to-[#680C11] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_12px_rgba(139, 18, 24,0.35)]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-5 text-[15px] font-bold tracking-tight text-white">
                      {item.title}
                    </h3>

                    {/* Short rounded crimson divider */}
                    <div className="mt-2.5 h-[2.5px] w-7 rounded-full bg-[#8B1218]" />

                    <p className="mt-3 text-[13px] leading-relaxed text-[#a1a3a8]">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom-right red corner triangle accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 bg-[#9E151C]"
                    style={{ clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6b. Wholesale & Bulk Ordering Process */}
      <section className="border-b border-neutral-200 bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1218]">
                Trade &amp; Wholesale
              </span>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-neutral-900 sm:text-3xl">
                Simple Bulk Ordering Process
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600">
              Direct trade support from {COMPANY_INFO.location}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {WHOLESALE_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative border border-neutral-200 bg-[#F6F7F8] p-5 sm:p-6 transition-colors hover:border-[#8B1218]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center bg-[#8B1218] font-mono text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-neutral-900">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Strong Enquiry CTA */}
      <section className="bg-[#8B1218] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              {COMPANY_INFO.legalName}
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
              Need Filter Specifications or Wholesale Availability?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/90">
              Reach our team directly by phone, WhatsApp, or enquiry form for fast part-code assistance.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#171717] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-black transition-colors"
            >
              WhatsApp Enquiry <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white bg-transparent px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#8B1218] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
