import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Download, ShieldCheck, Layers, Target, Award } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about FlowGuard Filters by FLOW GUARD AUTO ACCESSORIES TRADING L.L.C. — dedicated automotive filtration solutions for reliable engine and cabin performance.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About FlowGuard Filters | FLOW GUARD AUTO ACCESSORIES TRADING L.L.C.",
    description:
      "Dedicated automotive filtration solutions across Air, Oil, Fuel, and Cabin / AC systems.",
    url: "/about",
  },
};

const BRAND_VALUES = [
  {
    icon: ShieldCheck,
    title: "Dependable Protection",
    description:
      "Every FlowGuard filter is designed to help protect critical engine components and cabin systems from dust, carbon, and fuel contaminants.",
  },
  {
    icon: Layers,
    title: "Consistent Filtration Focus",
    description:
      "We concentrate exclusively on automotive filtration—Air, Oil, Fuel, and Cabin / AC filters—so every product line receives focused attention.",
  },
  {
    icon: Target,
    title: "Accurate Fitment Support",
    description:
      "Clear part-number indexing and direct technical enquiry support help workshops and fleet buyers verify the right filter before installation.",
  },
  {
    icon: Award,
    title: "Clean Visual & Packaging Standard",
    description:
      "From our recognizable red, black, and silver packaging to individual unit protection, FlowGuard stands for organized trade presentation.",
  },
];

export default function AboutPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello FlowGuard Filters, I would like to learn more about your automotive filter range."
  );

  return (
    <PublicShell>
      {/* Header */}
      <PageHeader
        eyebrow={COMPANY_INFO.legalName}
        title="About FlowGuard Filters"
        description={`${COMPANY_INFO.tagline} — Automotive filtration solutions built for reliable performance across passenger and heavy-duty vehicles.`}
        imageSrc="/images/hero-1.jpg"
        imageAlt="FlowGuard precision pleated automotive air filter"
      />

      {/* Brand Introduction */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="border-l-4 border-[#8B1218] pl-3 text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">
                Company Overview
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-neutral-900">
                Focused on Automotive Filtration Reliability
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                <strong className="text-neutral-900">{COMPANY_INFO.legalName}</strong> supplies the
                FlowGuard Filters product line from our base in {COMPANY_INFO.location} ({COMPANY_INFO.building}, Plot {COMPANY_INFO.plotNumber}).
              </p>
              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                Clean air, clean oil, clean fuel, and clean cabin airflow are essential to vehicle
                longevity and everyday driving comfort. FlowGuard Filters brings together a
                focused catalogue of automotive filtration products designed to support dependable
                engine operation and straightforward trade ordering.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
                <Link
                  href="/products"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#8B1218] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
                >
                  Explore Product Catalogue <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-neutral-300 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:border-neutral-900 transition-colors"
                >
                  Contact Our Team
                </a>
                <a
                  href="/FlowGuard-Filters-Company-Brochure.pdf"
                  download="FlowGuard-Filters-Company-Brochure.pdf"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-[#8B1218] bg-[#8B1218]/5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#8B1218] hover:bg-[#8B1218] hover:text-white transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download Brochure
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-neutral-200 bg-[#171717]">
                <Image
                  src="/images/hero-3.jpg"
                  alt="FlowGuard Automotive Filtration Lineup"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-neutral-200 bg-[#F6F7F8] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8B1218]">
                    Core Focus
                  </p>
                  <p className="mt-1 text-base font-bold text-neutral-900">
                    4 Filtration Systems
                  </p>
                  <p className="mt-1 text-xs text-neutral-600">
                    Air, Oil, Fuel &amp; Cabin / AC Filters
                  </p>
                </div>
                <div className="border border-neutral-200 bg-[#F6F7F8] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8B1218]">
                    Location
                  </p>
                  <p className="mt-1 text-base font-bold text-neutral-900">
                    {COMPANY_INFO.building}
                  </p>
                  <p className="mt-1 text-xs text-neutral-600">
                    {COMPANY_INFO.location}, Plot {COMPANY_INFO.plotNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="border-t border-neutral-200 bg-[#F6F7F8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1218]">
              Our Principles
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-neutral-900">
              FlowGuard Brand Values
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="border border-neutral-200 bg-white p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center bg-[#171717] text-white">
                    <Icon className="h-5 w-5 text-[#8B1218]" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-neutral-900">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
