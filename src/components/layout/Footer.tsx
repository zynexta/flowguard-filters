import React from "react";
import Link from "next/link";
import { Phone, MapPin, Building2, ArrowUpRight, ShieldCheck, Lock } from "lucide-react";
import { FlowGuardLogo } from "@/components/brand/FlowGuardLogo";
import { T } from "@/components/i18n/T";
import { COMPANY_INFO, buildWhatsAppUrl } from "@/lib/constants";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello FlowGuard Filters, I would like to enquire about your automotive filter products."
  );

  return (
    <footer className="bg-carbon-diagonal text-white border-t-4 border-[#8B1218]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand Column */}
          <div className="border border-white/10 bg-white/[0.03] p-4 md:border-0 md:bg-transparent md:p-0 lg:col-span-1">
            <FlowGuardLogo variant="dark" showTagline />
            <p className="mt-3 sm:mt-4 text-xs sm:text-sm leading-relaxed text-neutral-300">
              <T k="footer.desc" />
            </p>
            <div className="mt-4 sm:mt-5 inline-flex items-center gap-2 border border-neutral-700 bg-neutral-900/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#BFC0C2]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#8B1218]" />
              <T k="footer.badge" />
            </div>
          </div>

          {/* Mobile 2-Card Grid for Navigation & Categories */}
          <div className="grid grid-cols-2 gap-3 md:contents">
            {/* Quick Links */}
            <div className="border border-white/10 bg-white/[0.03] p-4 md:border-0 md:bg-transparent md:p-0">
              <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#BFC0C2]">
                <T k="footer.navigation" />
              </h3>
              <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/" className="text-neutral-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-neutral-300 hover:text-white transition-colors">
                  Product Catalogue
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-neutral-300 hover:text-white transition-colors">
                  About FlowGuard
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-neutral-300 hover:text-white transition-colors">
                  Contact &amp; Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
            <div className="border border-white/10 bg-white/[0.03] p-4 md:border-0 md:bg-transparent md:p-0">
              <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#BFC0C2]">
                <T k="footer.categories" />
              </h3>
              <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5 text-xs sm:text-sm">
                <li>
                  <Link
                    href="/products?category=air-filters"
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    Air Filters
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=oil-filters"
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    Oil Filters
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=fuel-filters"
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    Fuel Filters
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=cabin-ac-filters"
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    Cabin / AC Filters
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=coolant-filters"
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    Coolant Filters
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=inline-water-filter-cartridges"
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    Water Filters
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Company Contact */}
          <div className="border border-white/10 bg-white/[0.03] p-4 md:border-0 md:bg-transparent md:p-0">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#BFC0C2]">
              <T k="footer.company" />
            </h3>
            <div className="mt-4 space-y-3 text-sm text-neutral-300">
              <div className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1218]" />
                <div>
                  <p className="font-semibold text-white">{COMPANY_INFO.legalName}</p>
                  <p className="text-neutral-400">Building: {COMPANY_INFO.building}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1218]" />
                <div>
                  <p>{COMPANY_INFO.location}</p>
                  <p className="text-neutral-400">Plot Number: {COMPANY_INFO.plotNumber}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#8B1218]" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-semibold text-white hover:text-[#8B1218] transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 bg-[#8B1218] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
              >
                <T k="footer.whatsapp" /> <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <p className="tracking-wider uppercase text-[11px] text-[#BFC0C2]">
              {COMPANY_INFO.tagline}
            </p>
            <Link
              href="/admin"
              title="Admin Portal"
              aria-label="Admin Portal"
              className="inline-flex h-7 w-7 items-center justify-center border border-neutral-800 text-neutral-500 hover:border-[#8B1218] hover:text-white transition-colors"
            >
              <Lock className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
