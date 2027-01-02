"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Phone, ChevronDown } from "lucide-react";
import { FlowGuardLogo } from "@/components/brand/FlowGuardLogo";
import { ProductSearchBox } from "@/components/products/ProductSearchBox";
import { COMPANY_INFO } from "@/lib/constants";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import type { CategoryDTO } from "@/types/catalogue";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", key: "nav.home" as const },
  { href: "/products", key: "nav.products" as const },
  { href: "/categories", key: "nav.categories" as const },
  { href: "/about", key: "nav.about" as const },
  { href: "/contact", key: "nav.contact" as const },
];

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [categories, setCategories] = useState<CategoryDTO[]>([]);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    setCategoriesOpen(false);
    setMobileCategoriesOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/categories")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.categories) {
          setCategories(data.categories);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200",
        scrolled
          ? "border-b border-neutral-200 bg-white/95 backdrop-blur-md shadow-sm"
          : "border-b border-neutral-200/80 bg-white"
      )}
    >
      {/* Top Industrial Utility Strip */}
      <div className="hidden sm:block bg-[#171717] text-white text-[11px] tracking-wider uppercase">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-1.5">
          <span className="text-[#BFC0C2] font-medium">
            {COMPANY_INFO.legalName} — {COMPANY_INFO.location}
          </span>
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#8B1218] transition-colors"
          >
            <Phone className="h-3 w-3 text-[#8B1218]" />
            {COMPANY_INFO.phone}
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link href="/" aria-label="FlowGuard Filters Home" className="shrink-0">
          <FlowGuardLogo variant="light" />
        </Link>

        {/* Center: Primary Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-4 xl:gap-5">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);

            if (item.href === "/categories") {
              return (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={() => setCategoriesOpen(true)}
                  onMouseLeave={() => setCategoriesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "relative inline-flex items-center gap-1 whitespace-nowrap py-1.5 text-[11.5px] xl:text-xs font-bold uppercase tracking-wider transition-colors",
                      active
                        ? "text-[#8B1218]"
                        : "text-neutral-800 hover:text-[#8B1218]"
                    )}
                  >
                    {t(item.key)}
                    <ChevronDown
                      className={cn(
                        "h-3 w-3 transition-transform duration-150",
                        categoriesOpen && "rotate-180"
                      )}
                    />
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8B1218]" />
                    )}
                  </Link>

                  {categoriesOpen && (
                    <div className="absolute left-0 top-full z-50 w-64 border border-neutral-200 bg-white pt-1 shadow-xl">
                      <div className="border-t-2 border-[#8B1218] py-1.5">
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/products?category=${cat.slug}`}
                            className="flex items-center justify-between px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-800 hover:bg-neutral-50 hover:text-[#8B1218] transition-colors"
                          >
                            <span>{cat.name}</span>
                            {typeof cat._count?.products === "number" && (
                              <span className="font-mono text-[11px] text-neutral-400">
                                {cat._count.products}
                              </span>
                            )}
                          </Link>
                        ))}
                        <div className="mt-1 border-t border-neutral-100 pt-1">
                          <Link
                            href="/categories"
                            className="block px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#8B1218] hover:bg-neutral-50"
                          >
                            View All Categories →
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative inline-flex items-center whitespace-nowrap py-1.5 text-[11.5px] xl:text-xs font-bold uppercase tracking-wider transition-colors",
                  active
                    ? "text-[#8B1218]"
                    : "text-neutral-800 hover:text-[#8B1218]"
                )}
              >
                {t(item.key)}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8B1218]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Toggle + Desktop Search + Enquiry CTA + Mobile Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <div className="hidden md:inline-flex">
            <LanguageToggle />
          </div>

          <div className="hidden md:block w-52 xl:w-64">
            <ProductSearchBox
              variant="navbar"
              placeholder={t("nav.searchPlaceholder")}
            />
          </div>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-none bg-[#8B1218] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#680C11] shrink-0"
          >
            {t("nav.enquire")}
          </Link>

          <div className="inline-flex md:hidden">
            <LanguageToggle compact />
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-label="Toggle product search"
            className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-neutral-200 text-neutral-800 hover:border-[#8B1218] hover:text-[#8B1218] transition-colors"
          >
            {mobileSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setMobileSearchOpen(false);
            }}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center border border-neutral-200 text-neutral-800 hover:border-[#8B1218] hover:text-[#8B1218] transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Drawer */}
      {mobileSearchOpen && (
        <div className="border-t border-neutral-200 bg-neutral-50 px-4 py-4 md:hidden">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
            Search Automotive Filters
          </p>
          <ProductSearchBox
            variant="mobile"
            autoFocus
            onSelectResult={() => setMobileSearchOpen(false)}
          />
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-white px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-neutral-100">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);

              if (item.href === "/categories") {
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      onClick={() => setMobileCategoriesOpen((prev) => !prev)}
                      className={cn(
                        "flex w-full items-center justify-between py-3 text-sm font-bold uppercase tracking-wider",
                        active ? "text-[#8B1218]" : "text-neutral-800"
                      )}
                    >
                      <span>{t(item.key)}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          mobileCategoriesOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {mobileCategoriesOpen && (
                      <div className="mb-3 space-y-1 border-l-2 border-[#8B1218] bg-neutral-50 py-2 pl-3 pr-2">
                        <Link
                          href="/categories"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1.5 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:text-[#8B1218]"
                        >
                          {t("nav.allCategories")}
                        </Link>
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/products?category=${cat.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between py-1.5 text-xs font-medium text-neutral-700 hover:text-[#8B1218]"
                          >
                            <span>{cat.name}</span>
                            {typeof cat._count?.products === "number" && (
                              <span className="font-mono text-[11px] text-neutral-400">
                                ({cat._count.products})
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "block py-3 text-sm font-bold uppercase tracking-wider",
                      active ? "text-[#8B1218]" : "text-neutral-800"
                    )}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-3 border-t border-neutral-100 flex flex-col gap-2">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 border border-neutral-300 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-800"
            >
              <Phone className="h-3.5 w-3.5 text-[#8B1218]" />
              {COMPANY_INFO.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#8B1218] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
            >
              {t("nav.enquire")}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
