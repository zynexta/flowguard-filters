import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { categoryUpdateSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { cleanupUnusedCloudinaryImage } from "@/lib/cloudinary";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const category = await prisma.category.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: {
        _count: { select: { products: true } },
      },
    });

    if (!category) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ category });
  } catch (error) {
    console.error("GET /api/categories/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch category" },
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
    const existing = await prisma.category.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    const body = await request.json();
    const parsed = categoryUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const nextName = parsed.data.name ?? existing.name;
    const nextSlug =
      parsed.data.slug ?? (parsed.data.name ? slugify(parsed.data.name) : existing.slug);

    const conflict = await prisma.category.findFirst({
      where: {
        id: { not: id },
        OR: [{ name: { equals: nextName, mode: "insensitive" } }, { slug: nextSlug }],
      },
    });
    if (conflict) {
      return NextResponse.json(
        { error: "Another category already uses this name or slug" },
        { status: 409 }
      );
    }

    const category = await prisma.category.update({
      where: { id },
      data: {
        name: nextName,
        slug: nextSlug,
        description:
          parsed.data.description !== undefined ? parsed.data.description : existing.description,
        image: parsed.data.image !== undefined ? parsed.data.image : existing.image,
      },
    });

    if (existing.image && category.image !== existing.image) {
      await cleanupUnusedCloudinaryImage(existing.image);
    }

    return NextResponse.json({ category });
  } catch (error) {
    console.error("PUT /api/categories/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update category" },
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
    const existing = await prisma.category.findUnique({
      where: { id },
      include: { _count: { select: { products: true } } },
    });

    if (!existing) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    if (existing._count.products > 0) {
      return NextResponse.json(
        {
          error: `Cannot delete category "${existing.name}" because ${existing._count.products} product(s) are assigned to it. Reassign or delete those products first.`,
        },
        { status: 409 }
      );
    }

    await prisma.category.delete({ where: { id } });
    await cleanupUnusedCloudinaryImage(existing.image);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/categories/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete category" },
      { status: 500 }
    );
  }
}
