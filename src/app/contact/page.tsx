import React from "react";
import type { Metadata } from "next";
import { Phone, MapPin, Building2, MessageSquare, Navigation, ExternalLink } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { FlowGuardLogo } from "@/components/brand/FlowGuardLogo";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact FLOW GUARD AUTO ACCESSORIES TRADING L.L.C. at AL MEZAN, Muhaisanah Fourth, Plot 21-0, or call +971 54 44 00 973.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact FlowGuard Filters | FLOW GUARD AUTO ACCESSORIES TRADING L.L.C.",
    description:
      "Reach our trading desk at AL MEZAN, Muhaisanah Fourth, Plot 21-0, or +971 54 44 00 973.",
    url: "/contact",
  },
};

interface ContactPageProps {
  searchParams: Promise<{ product?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialProductCode = params.product?.trim() || "";
  const whatsappUrl = buildWhatsAppUrl(
    initialProductCode
      ? `Hello FlowGuard Filters, I would like to enquire about product code ${initialProductCode}.`
      : "Hello FlowGuard Filters, I would like to enquire about your automotive filter products."
  );

  return (
    <PublicShell>
      {/* Header */}
      <PageHeader
        eyebrow="Trade & Product Enquiries"
        title="Contact FlowGuard Filters"
        description="Reach our trading desk for product availability, bulk enquiries, and part-number support."
        imageSrc="/images/hero-2.jpg"
        imageAlt="FlowGuard heavy-duty oil and fuel filters"
      />

      {/* Main Content */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Official Company Details + Map Placeholder */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-neutral-200 bg-[#F6F7F8] p-6 sm:p-8">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B1218]">
                  Official Company Details
                </span>
                <h2 className="mt-2 text-xl font-black text-neutral-900">
                  {COMPANY_INFO.legalName}
                </h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8B1218]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        Building
                      </p>
                      <p className="font-semibold text-neutral-900">{COMPANY_INFO.building}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8B1218]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        Address
                      </p>
                      <p className="font-semibold text-neutral-900">{COMPANY_INFO.location}</p>
                      <p className="text-neutral-700">Plot Number: {COMPANY_INFO.plotNumber}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#8B1218]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        Phone
                      </p>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="text-base font-bold text-neutral-900 hover:text-[#8B1218] transition-colors"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-[#171717] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-black transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#8B1218]" />
                    Call Now
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-[#8B1218] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </div>
              </div>

              {/* Google Maps Location */}
              <div className="border border-neutral-200 border-t-4 border-t-[#8B1218] bg-[#171717] text-white overflow-hidden">
                <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <Navigation className="h-4 w-4 text-[#8B1218] shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-white">
                        Dubai Location Map
                      </p>
                      <p className="text-[11px] text-neutral-400">
                        {COMPANY_INFO.building}, {COMPANY_INFO.location}, Plot {COMPANY_INFO.plotNumber}
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Muhaisanah+Fourth+Dubai+UAE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 bg-[#8B1218] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
                  >
                    Open Map
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="aspect-[16/10] w-full bg-[#1F1F22]">
                  <iframe
                    title="FlowGuard Filters — Muhaisanah Fourth, Dubai Location"
                    src="https://maps.google.com/maps?q=Muhaisanah+Fourth+Dubai+UAE&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form + Brand Assurance Card */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="border border-neutral-200 bg-white p-6 sm:p-8 shadow-xs">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B1218]">
                  Send a Message
                </span>
                <h2 className="mt-1 text-2xl font-black tracking-tight text-neutral-900">
                  Product &amp; Trade Enquiry Form
                </h2>
                <p className="mt-2 mb-6 text-sm text-neutral-600">
                  Complete the form below and our team will respond with product specifications and availability.
                </p>

                <ContactForm initialProductCode={initialProductCode} />
              </div>

              {/* Clean Brand Logo Mark on White Background */}
              <div className="hidden lg:flex flex-1 flex-col items-center justify-center py-6 text-center">
                <div className="scale-125">
                  <FlowGuardLogo variant="light" />
                </div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400">
                  {COMPANY_INFO.tagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
