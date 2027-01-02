import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Download,
  ShieldCheck,
  Layers,
  Target,
  Award,
  Eye,
  Compass,
  Package,
  Truck,
  Headphones,
  Handshake,
  Car,
  Wrench,
  Zap,
  Droplets,
} from "lucide-react";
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
      "We concentrate exclusively on automotive and water filtration—Air, Oil, Fuel, Coolant, and Inline Water systems—so every product line receives focused attention.",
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

const STRENGTHS = [
  {
    icon: Award,
    title: "Wide Product Range",
    description: "152+ filtration products across automotive, heavy-duty, and water systems.",
  },
  {
    icon: Package,
    title: "Ready Stock",
    description: "Consistent inventory availability for fast trade and workshop fulfillment.",
  },
  {
    icon: ShieldCheck,
    title: "Assured Quality",
    description: "Trusted and tested filtration media engineered for demanding GCC climates.",
  },
  {
    icon: Truck,
    title: "GCC Dispatch",
    description: "Timely and reliable supply across Dubai, the UAE, and GCC markets.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "Direct part number cross-referencing and fitment guidance.",
  },
  {
    icon: Handshake,
    title: "Trade Focused",
    description: "Dedicated wholesale solutions for workshops, fleets, and distributors.",
  },
];

const APPLICATIONS = [
  {
    icon: Car,
    label: "Passenger Vehicles",
    subtitle: "Sedans, SUVs & 4x4s",
    image: "/images/applications/passenger.jpg",
  },
  {
    icon: Truck,
    label: "Light Commercial",
    subtitle: "Vans & Pickups",
    image: "/images/applications/light-commercial.jpg",
  },
  {
    icon: Truck,
    label: "Heavy-duty Vehicles",
    subtitle: "Trucks & Fleet Transport",
    image: "/images/applications/heavy-duty.jpg",
  },
  {
    icon: Wrench,
    label: "Construction Equipment",
    subtitle: "Excavators & Loaders",
    image: "/images/applications/construction.jpg",
  },
  {
    icon: Zap,
    label: "Generators & Industrial",
    subtitle: "Power & Plant Units",
    image: "/images/applications/generators.jpg",
  },
  {
    icon: Droplets,
    label: "Water Filtration Systems",
    subtitle: "RO & Inline Cartridges",
    image: "/images/applications/water-systems.jpg",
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
                    Product Portfolio
                  </p>
                  <p className="mt-1 text-base font-bold text-neutral-900">
                    152+ Active SKUs
                  </p>
                  <p className="mt-1 text-xs text-neutral-600">
                    Automotive &amp; Water Filtration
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

          {/* At a Glance Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-neutral-200 pt-10 lg:grid-cols-4">
            <div className="border border-neutral-200 bg-[#F6F7F8] p-5">
              <p className="text-2xl font-black text-[#8B1218]">152+</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
                Active Products
              </p>
            </div>
            <div className="border border-neutral-200 bg-[#F6F7F8] p-5">
              <p className="text-2xl font-black text-[#8B1218]">OEM / FG</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
                Part Cross-Reference
              </p>
            </div>
            <div className="border border-neutral-200 bg-[#F6F7F8] p-5">
              <p className="text-2xl font-black text-[#8B1218]">UAE &amp; GCC</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
                Regional Dispatch
              </p>
            </div>
            <div className="border border-neutral-200 bg-[#F6F7F8] p-5">
              <p className="text-2xl font-black text-[#8B1218]">Wholesale</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-neutral-900">
                &amp; Trade Supply
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#171717] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1218]">
              Driven by Purpose
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight">
              Focused on Protection
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border border-white/10 border-l-4 border-l-[#8B1218] bg-[#1F1F22] p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center bg-[#8B1218] text-white">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-black tracking-tight">Our Vision</h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-300">
                To be the filtration brand that workshops, fleets and traders across the GCC ask
                for by name.
              </p>
            </div>

            <div className="border border-white/10 border-l-4 border-l-[#8B1218] bg-[#1F1F22] p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center bg-[#8B1218] text-white">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-black tracking-tight">Our Mission</h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-300">
                To supply dependable filtration products that protect engines, vehicle cabins and
                water systems, while simplifying the purchasing experience through clear part
                numbers, prompt stock confirmation and helpful customer support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose FlowGuard */}
      <section className="border-t border-neutral-200 bg-[#F6F7F8] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1218]">
              Our Strengths
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-neutral-900">
              Why Choose FlowGuard Filters?
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              A reliable filtration partner for workshops, fleets and trade buyers across the GCC.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STRENGTHS.map((item, idx) => {
              const Icon = item.icon;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={item.title}
                  className="group relative border border-neutral-200 border-t-2 border-t-[#8B1218] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B1218] hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center bg-[#171717] text-white transition-colors group-hover:bg-[#8B1218]">
                      <Icon className="h-5 w-5 text-[#8B1218] transition-colors group-hover:text-white" />
                    </div>
                    <span className="font-mono text-2xl font-black text-neutral-200 transition-colors group-hover:text-[#8B1218]/25">
                      {num}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-neutral-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="relative overflow-hidden bg-[#171717] py-16 text-white lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 14px)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1218]">
              Applications
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-white">
              Trusted Across Multiple Applications
            </h2>
            <p className="mt-2 text-sm text-neutral-300">
              Reliable filtration solutions for passenger vehicles, commercial fleets, heavy
              equipment, and water systems.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
            {APPLICATIONS.map((app) => {
              const Icon = app.icon;
              return (
                <div
                  key={app.label}
                  className="group relative overflow-hidden border-2 border-[#8B1218]/70 bg-[#1F1F22] transition-all duration-200 hover:-translate-y-1 hover:border-[#C41E27] hover:shadow-[0_0_24px_rgba(139,18,24,0.35)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={app.image}
                      alt={app.label}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/30 to-transparent" />
                    <div className="absolute left-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center bg-[#8B1218] text-white shadow">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="p-3 sm:p-3.5">
                    <p className="text-xs sm:text-sm font-bold leading-snug text-white">
                      {app.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-neutral-400">{app.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="border-t border-neutral-200 bg-white py-16 lg:py-20">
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
            {BRAND_VALUES.map((val, idx) => {
              const Icon = val.icon;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={val.title}
                  className="group border border-neutral-200 border-t-4 border-t-[#171717] bg-[#F6F7F8] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B1218] hover:border-t-[#8B1218] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center bg-[#171717] text-white transition-colors group-hover:bg-[#8B1218]">
                      <Icon className="h-5 w-5 text-[#8B1218] transition-colors group-hover:text-white" />
                    </div>
                    <span className="font-mono text-xs font-bold text-neutral-400">
                      {num}
                    </span>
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

      {/* Compact Trade CTA */}
      <section className="bg-[#8B1218] py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              {COMPANY_INFO.legalName}
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
              Need Fitment Help or Bulk Pricing?
            </h2>
            <p className="mt-1.5 text-sm text-white/90">
              Visit our {COMPANY_INFO.location} office ({COMPANY_INFO.building}, Plot {COMPANY_INFO.plotNumber}) or send a direct enquiry.
            </p>
          </div>
          <div className="grid w-full grid-cols-1 gap-3 sm:flex sm:w-auto sm:flex-wrap shrink-0">
            <Link
              href="/contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#171717] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-black transition-colors"
            >
              Contact &amp; Location Map <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-white bg-transparent px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#8B1218] transition-colors"
            >
              Browse Catalogue
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
