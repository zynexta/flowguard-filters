import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { productSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import type { Prisma } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const featured = searchParams.get("featured");
    const available = searchParams.get("available");
    const limitParam = searchParams.get("limit");

    const where: Prisma.ProductWhereInput = {};

    if (q) {
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { code: { contains: q, mode: "insensitive" } },
        { shortDescription: { contains: q, mode: "insensitive" } },
        { detailedDescription: { contains: q, mode: "insensitive" } },
        { compatibility: { contains: q, mode: "insensitive" } },
        { category: { name: { contains: q, mode: "insensitive" } } },
      ];
    }

    if (category && category !== "all") {
      where.category = {
        OR: [{ slug: category }, { id: category }],
      };
    }

    if (featured === "true") {
      where.isFeatured = true;
    }

    if (available === "true") {
      where.isAvailable = true;
    } else if (available === "false") {
      where.isAvailable = false;
    }

    const take = limitParam ? Math.min(Math.max(parseInt(limitParam, 10) || 50, 1), 250) : undefined;

    const products = await prisma.product.findMany({
      where,
      include: {
        category: {
          select: { id: true, name: true, slug: true },
        },
      },
      orderBy: [{ isFeatured: "desc" }, { code: "asc" }],
      take,
    });

    return NextResponse.json({ products });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const slug = data.slug || slugify(`${data.name}-${data.code}`);

    const category = await prisma.category.findUnique({
      where: { id: data.categoryId },
    });
    if (!category) {
      return NextResponse.json({ error: "Selected category does not exist" }, { status: 400 });
    }

    const conflict = await prisma.product.findFirst({
      where: {
        OR: [{ code: { equals: data.code, mode: "insensitive" } }, { slug }],
      },
    });
    if (conflict) {
      return NextResponse.json(
        { error: "A product with this code / SKU or slug already exists" },
        { status: 409 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug,
        code: data.code.toUpperCase(),
        shortDescription: data.shortDescription,
        detailedDescription: data.detailedDescription,
        image: data.image,
        features: data.features,
        specifications: data.specifications,
        compatibility: data.compatibility || null,
        isAvailable: data.isAvailable,
        isFeatured: data.isFeatured,
        categoryId: data.categoryId,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
