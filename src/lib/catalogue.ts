import { prisma } from "@/lib/prisma";
import type { CategoryDTO, EnquiryDTO, ProductDTO } from "@/types/catalogue";

function mapProduct(row: {
  id: string;
  name: string;
  slug: string;
  code: string;
  shortDescription: string;
  detailedDescription: string;
  image: string;
  features: string[];
  specifications: unknown;
  compatibility: string | null;
  isAvailable: boolean;
  isFeatured: boolean;
  categoryId: string;
  category: { id: string; name: string; slug: string };
  createdAt: Date;
  updatedAt: Date;
}): ProductDTO {
  return {
    ...row,
    specifications:
      row.specifications && typeof row.specifications === "object" && !Array.isArray(row.specifications)
        ? (row.specifications as Record<string, string>)
        : {},
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function getCategories(): Promise<CategoryDTO[]> {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: { products: true },
      },
    },
  });
  return categories;
}

export async function getFeaturedProducts(limit?: number): Promise<ProductDTO[]> {
  const products = await prisma.product.findMany({
    where: { isFeatured: true, isAvailable: true },
    include: {
      category: {
        select: { id: true, name: true, slug: true },
      },
    },
    orderBy: [{ updatedAt: "desc" }, { code: "asc" }],
  });

  const mapped = products.map(mapProduct);
  return typeof limit === "number" ? mapped.slice(0, limit) : mapped;
}

export async function getProducts(options?: {
  q?: string;
  categorySlug?: string;
}): Promise<ProductDTO[]> {
  const q = options?.q?.trim() || "";
  const categorySlug = options?.categorySlug?.trim() || "";

  const products = await prisma.product.findMany({
    where: {
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" } },
              { code: { contains: q, mode: "insensitive" } },
              { shortDescription: { contains: q, mode: "insensitive" } },
              { detailedDescription: { contains: q, mode: "insensitive" } },
              { compatibility: { contains: q, mode: "insensitive" } },
              { category: { name: { contains: q, mode: "insensitive" } } },
            ],
          }
        : {}),
      ...(categorySlug && categorySlug !== "all"
        ? {
            category: {
              slug: categorySlug,
            },
          }
        : {}),
    },
    include: {
      category: {
        select: { id: true, name: true, slug: true },
      },
    },
    orderBy: [{ isFeatured: "desc" }, { code: "asc" }],
  });

  return products.map(mapProduct);
}

export async function getProductBySlugOrId(slugOrId: string): Promise<ProductDTO | null> {
  const product = await prisma.product.findFirst({
    where: {
      OR: [
        { slug: slugOrId },
        { id: slugOrId },
        { code: { equals: slugOrId, mode: "insensitive" } },
      ],
    },
    include: {
      category: {
        select: { id: true, name: true, slug: true },
      },
    },
  });

  return product ? mapProduct(product) : null;
}

export async function getRelatedProducts(
  categoryId: string,
  excludeProductId: string,
  limit = 4
): Promise<ProductDTO[]> {
  const products = await prisma.product.findMany({
    where: {
      categoryId,
      id: { not: excludeProductId },
    },
    include: {
      category: {
        select: { id: true, name: true, slug: true },
      },
    },
    orderBy: { code: "asc" },
    take: limit,
  });

  return products.map(mapProduct);
}

export async function getEnquiries(): Promise<EnquiryDTO[]> {
  const rows = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
  });
  return rows.map((row) => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }));
}
