import { prisma } from "@/lib/prisma";
import type { CategoryDTO, ProductDTO } from "@/types/catalogue";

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

export async function getFeaturedProducts(limit = 4): Promise<ProductDTO[]> {
  const products = await prisma.product.findMany({
    where: { isFeatured: true, isAvailable: true },
    include: {
      category: {
        select: { id: true, name: true, slug: true },
      },
    },
    orderBy: { code: "asc" },
  });

  // Prioritize one featured product per distinct category so the row shows 4 distinct filter types
  const seenCategories = new Set<string>();
  const diverse: typeof products = [];
  const rest: typeof products = [];

  for (const prod of products) {
    if (!seenCategories.has(prod.categoryId)) {
      seenCategories.add(prod.categoryId);
      diverse.push(prod);
    } else {
      rest.push(prod);
    }
  }

  return [...diverse, ...rest].slice(0, limit).map(mapProduct);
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
