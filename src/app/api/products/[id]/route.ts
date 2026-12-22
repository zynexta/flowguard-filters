import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { productUpdateSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { cleanupUnusedCloudinaryImage } from "@/lib/cloudinary";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const product = await prisma.product.findFirst({
      where: {
        OR: [{ id }, { slug: id }, { code: { equals: id, mode: "insensitive" } }],
      },
      include: {
        category: {
          select: { id: true, name: true, slug: true },
        },
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error("GET /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const body = await request.json();
    const parsed = productUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.categoryId) {
      const category = await prisma.category.findUnique({
        where: { id: data.categoryId },
      });
      if (!category) {
        return NextResponse.json({ error: "Selected category does not exist" }, { status: 400 });
      }
    }

    const nextCode = data.code ? data.code.toUpperCase() : existing.code;
    const nextName = data.name ?? existing.name;
    const nextSlug =
      data.slug ??
      (data.name || data.code ? slugify(`${nextName}-${nextCode}`) : existing.slug);

    const conflict = await prisma.product.findFirst({
      where: {
        id: { not: id },
        OR: [{ code: { equals: nextCode, mode: "insensitive" } }, { slug: nextSlug }],
      },
    });
    if (conflict) {
      return NextResponse.json(
        { error: "Another product already uses this code / SKU or slug" },
        { status: 409 }
      );
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        name: nextName,
        slug: nextSlug,
        code: nextCode,
        shortDescription: data.shortDescription ?? existing.shortDescription,
        detailedDescription: data.detailedDescription ?? existing.detailedDescription,
        image: data.image ?? existing.image,
        features: data.features ?? existing.features,
        specifications: data.specifications ?? (existing.specifications as Record<string, string>),
        compatibility:
          data.compatibility !== undefined ? data.compatibility : existing.compatibility,
        isAvailable: data.isAvailable ?? existing.isAvailable,
        isFeatured: data.isFeatured ?? existing.isFeatured,
        categoryId: data.categoryId ?? existing.categoryId,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });

    if (existing.image && product.image !== existing.image) {
      await cleanupUnusedCloudinaryImage(existing.image);
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error("PUT /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await prisma.product.delete({ where: { id } });
    await cleanupUnusedCloudinaryImage(existing.image);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
