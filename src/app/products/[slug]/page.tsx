import React from "react";
import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MessageSquare,
  Phone,
  ShieldCheck,
  Info,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { ProductCard } from "@/components/products/ProductCard";
import { getProductBySlugOrId, getRelatedProducts } from "@/lib/catalogue";
import {
  COMPANY_INFO,
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/constants";

export const dynamic = "force-dynamic";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlugOrId(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} (${product.code})`,
    description: `${product.shortDescription} — Part Code: ${product.code}. Supplied by ${COMPANY_INFO.brandName}, Dubai, U.A.E.`,
    keywords: [
      product.code,
      product.name,
      product.category.name,
      COMPANY_INFO.brandName,
      "Automotive Filters Dubai",
    ],
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} (${product.code}) | FlowGuard Filters`,
      description: product.shortDescription,
      url: `/products/${product.slug}`,
      images: [
        {
          url: product.image,
          width: 1024,
          height: 1024,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlugOrId(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.categoryId, product.id, 4);
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host") || "localhost:3000";
  const proto = hdrs.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  const origin = `${proto}://${host}`;
  const productUrl = `${origin}/products/${product.slug}`;
  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `${origin}${product.image}`;

  const whatsappEnquiryUrl = buildWhatsAppUrl(
    buildProductEnquiryMessage(product.name, product.code, {
      categoryName: product.category.name,
      imageUrl,
      productUrl,
      specifications: product.specifications,
      isAvailable: product.isAvailable,
    })
  );
  const specEntries = Object.entries(product.specifications || {});
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.code,
    mpn: product.code,
    category: product.category.name,
    description: product.detailedDescription,
    image: imageUrl,
    url: productUrl,
    brand: {
      "@type": "Brand",
      name: COMPANY_INFO.brandName,
    },
    manufacturer: {
      "@type": "Organization",
      name: COMPANY_INFO.legalName,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      availability: product.isAvailable
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder",
      seller: {
        "@type": "Organization",
        name: COMPANY_INFO.legalName,
      },
    },
  };

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      {/* Breadcrumb Bar */}
      <div className="border-b border-neutral-200 bg-[#F6F7F8]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8 text-xs">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-neutral-500">
            <Link href="/" className="hover:text-[#8B1218] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#8B1218] transition-colors">
              Products
            </Link>
            <span>/</span>
            <Link
              href={`/products?category=${product.category.slug}`}
              className="hover:text-[#8B1218] transition-colors"
            >
              {product.category.name}
            </Link>
            <span>/</span>
            <span className="font-semibold text-neutral-900">{product.code}</span>
          </nav>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-neutral-700 hover:text-[#8B1218] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Catalogue
          </Link>
        </div>
      </div>

      {/* Main Product Details */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Large Product Image */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 border border-neutral-200 bg-[#F7F7F7] p-4">
                <div className="relative aspect-square w-full overflow-hidden bg-white border border-neutral-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-contain p-3"
                  />
                  <span className="absolute left-4 top-4 bg-[#171717] px-3 py-1.5 font-mono text-xs font-bold tracking-wider text-white">
                    {product.code}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-3 text-xs text-neutral-500">
                  <span>FlowGuard Official Catalogue</span>
                  <span className="font-semibold text-neutral-800">PCS: 1</span>
                </div>
              </div>
            </div>

            {/* Right: Product Info, Features, Specs, Enquiry */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/products?category=${product.category.slug}`}
                  className="bg-[#8B1218] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
                >
                  {product.category.name}
                </Link>

                {product.isAvailable ? (
                  <span className="inline-flex items-center gap-1.5 border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Available for Enquiry
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                    <Clock className="h-3.5 w-3.5" />
                    Available on Order
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
                {product.name}
              </h1>

              <p className="mt-2 font-mono text-sm font-bold text-neutral-500">
                PART NUMBER / SKU: <span className="text-[#171717]">{product.code}</span>
              </p>

              <p className="mt-5 text-base leading-relaxed text-neutral-700">
                {product.detailedDescription}
              </p>

              {/* Enquiry Action Box */}
              <div className="mt-8 border border-neutral-200 bg-[#F6F7F8] p-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
                  Direct Product Enquiry
                </h2>
                <p className="mt-1 text-sm text-neutral-700">
                  Request pricing, bulk availability, or fitment verification for{" "}
                  <strong>{product.name}</strong> ({product.code}).
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
                  <a
                    href={whatsappEnquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#8B1218] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Enquire on WhatsApp
                  </a>
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.code)}`}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#171717] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-black transition-colors"
                  >
                    Send Enquiry Form
                  </Link>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-neutral-300 bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:border-neutral-900 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#8B1218]" />
                    Call
                  </a>
                </div>
              </div>

              {/* Key Features */}
              {product.features.length > 0 && (
                <div className="mt-10">
                  <h2 className="border-b border-neutral-200 pb-2 text-sm font-black uppercase tracking-wider text-neutral-900">
                    Key Features
                  </h2>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {product.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 border border-neutral-100 bg-neutral-50/70 p-3 text-sm text-neutral-700"
                      >
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1218]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technical Specifications */}
              {specEntries.length > 0 && (
                <div className="mt-10">
                  <h2 className="border-b border-neutral-200 pb-2 text-sm font-black uppercase tracking-wider text-neutral-900">
                    Technical Specifications
                  </h2>
                  <div className="mt-4 overflow-hidden border border-neutral-200">
                    <table className="w-full text-left text-sm">
                      <tbody className="divide-y divide-neutral-200">
                        {specEntries.map(([key, value]) => (
                          <tr key={key} className="odd:bg-white even:bg-[#F9FAFB]">
                            <th className="w-2/5 px-4 py-3 font-semibold text-neutral-700">
                              {key}
                            </th>
                            <td className="px-4 py-3 text-neutral-900">{String(value)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Vehicle Compatibility (when available) */}
              {product.compatibility && (
                <div className="mt-8 border-l-4 border-[#171717] bg-[#F6F7F8] p-4">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1218]" />
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                        Application &amp; Fitment Guidance
                      </h3>
                      <p className="mt-1 text-sm text-neutral-700">{product.compatibility}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-neutral-200 bg-[#F6F7F8] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black tracking-tight text-neutral-900">
                More in {product.category.name}
              </h2>
              <Link
                href={`/products?category=${product.category.slug}`}
                className="text-xs font-bold uppercase tracking-wider text-[#8B1218] hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PublicShell>
  );
}
