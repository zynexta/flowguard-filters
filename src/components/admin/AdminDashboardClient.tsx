"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ExternalLink,
  Package,
  FolderTree,
  LayoutDashboard,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  Search,
  Loader2,
} from "lucide-react";
import { FlowGuardLogo } from "@/components/brand/FlowGuardLogo";
import type { CategoryDTO, ProductDTO } from "@/types/catalogue";
import { cn } from "@/lib/utils";

interface AdminDashboardClientProps {
  username: string;
  initialProducts: ProductDTO[];
  initialCategories: CategoryDTO[];
}

type AdminTab = "overview" | "products" | "categories";

interface SpecRow {
  key: string;
  value: string;
}

const EMPTY_PRODUCT_FORM = {
  id: "",
  name: "",
  code: "",
  categoryId: "",
  image: "/images/product-air-filter.jpg",
  shortDescription: "",
  detailedDescription: "",
  featuresText: "",
  compatibility: "",
  isAvailable: true,
  isFeatured: false,
};

export function AdminDashboardClient({
  username,
  initialProducts,
  initialCategories,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [products, setProducts] = useState<ProductDTO[]>(initialProducts);
  const [categories, setCategories] = useState<CategoryDTO[]>(initialCategories);
  const [searchTerm, setSearchTerm] = useState("");
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Product Form Modal State
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [specRows, setSpecRows] = useState<SpecRow[]>([
    { key: "Part Number", value: "" },
    { key: "Packaging Unit", value: "1 PCS" },
  ]);
  const [isSavingProduct, setIsSavingProduct] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Category Form State
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [categoryForm, setCategoryForm] = useState({
    id: "",
    name: "",
    description: "",
    image: "/images/product-air-filter.jpg",
  });
  const [isSavingCategory, setIsSavingCategory] = useState(false);

  const showToast = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 5000);
  };

  const refreshData = async () => {
    const [prodRes, catRes] = await Promise.all([
      fetch("/api/products"),
      fetch("/api/categories"),
    ]);
    if (prodRes.ok) {
      const pData = await prodRes.json();
      setProducts(pData.products || []);
    }
    if (catRes.ok) {
      const cData = await catRes.json();
      setCategories(cData.categories || []);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q)
    );
  }, [products, searchTerm]);

  const openAddProduct = () => {
    setProductForm({
      ...EMPTY_PRODUCT_FORM,
      categoryId: categories[0]?.id || "",
    });
    setSpecRows([
      { key: "Part Number", value: "" },
      { key: "Packaging Unit", value: "1 PCS" },
    ]);
    setProductModalOpen(true);
  };

  const openEditProduct = (product: ProductDTO) => {
    setProductForm({
      id: product.id,
      name: product.name,
      code: product.code,
      categoryId: product.categoryId,
      image: product.image,
      shortDescription: product.shortDescription,
      detailedDescription: product.detailedDescription,
      featuresText: (product.features || []).join("\n"),
      compatibility: product.compatibility || "",
      isAvailable: product.isAvailable,
      isFeatured: product.isFeatured,
    });
    const entries = Object.entries(product.specifications || {});
    setSpecRows(
      entries.length > 0
        ? entries.map(([key, value]) => ({ key, value: String(value) }))
        : [{ key: "Part Number", value: product.code }]
    );
    setProductModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Image upload failed");
        return;
      }
      setProductForm((prev) => ({ ...prev, image: data.url }));
      showToast("success", "Product image uploaded successfully.");
    } catch {
      showToast("error", "Error uploading image.");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProduct(true);

    const features = productForm.featuresText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const specifications: Record<string, string> = {};
    for (const row of specRows) {
      if (row.key.trim() && row.value.trim()) {
        specifications[row.key.trim()] = row.value.trim();
      }
    }

    const payload = {
      name: productForm.name,
      code: productForm.code,
      categoryId: productForm.categoryId,
      image: productForm.image,
      shortDescription: productForm.shortDescription,
      detailedDescription: productForm.detailedDescription,
      features,
      specifications,
      compatibility: productForm.compatibility || null,
      isAvailable: productForm.isAvailable,
      isFeatured: productForm.isFeatured,
    };

    try {
      const isEdit = Boolean(productForm.id);
      const url = isEdit ? `/api/products/${productForm.id}` : "/api/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Failed to save product");
        return;
      }

      await refreshData();
      setProductModalOpen(false);
      showToast("success", isEdit ? "Product updated." : "Product created.");
    } catch {
      showToast("error", "Network error while saving product.");
    } finally {
      setIsSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (product: ProductDTO) => {
    if (!confirm(`Delete "${product.name}" (${product.code})?`)) return;
    try {
      const res = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Failed to delete product");
        return;
      }
      await refreshData();
      showToast("success", `Deleted ${product.name}.`);
    } catch {
      showToast("error", "Network error while deleting product.");
    }
  };

  const handleToggleAvailability = async (product: ProductDTO) => {
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable: !product.isAvailable }),
      });
      if (res.ok) {
        await refreshData();
        showToast(
          "success",
          `${product.code} marked as ${!product.isAvailable ? "In Stock" : "On Order"}.`
        );
      }
    } catch {
      showToast("error", "Failed to update availability.");
    }
  };

  const openAddCategory = () => {
    setCategoryForm({
      id: "",
      name: "",
      description: "",
      image: "/images/product-air-filter.jpg",
    });
    setCategoryModalOpen(true);
  };

  const openEditCategory = (cat: CategoryDTO) => {
    setCategoryForm({
      id: cat.id,
      name: cat.name,
      description: cat.description || "",
      image: cat.image || "/images/product-air-filter.jpg",
    });
    setCategoryModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingCategory(true);
    try {
      const isEdit = Boolean(categoryForm.id);
      const url = isEdit ? `/api/categories/${categoryForm.id}` : "/api/categories";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: categoryForm.name,
          description: categoryForm.description || null,
          image: categoryForm.image || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Failed to save category");
        return;
      }
      await refreshData();
      setCategoryModalOpen(false);
      showToast("success", isEdit ? "Category updated." : "Category created.");
    } catch {
      showToast("error", "Network error while saving category.");
    } finally {
      setIsSavingCategory(false);
    }
  };

  const handleDeleteCategory = async (cat: CategoryDTO) => {
    if (!confirm(`Delete category "${cat.name}"?`)) return;
    try {
      const res = await fetch(`/api/categories/${cat.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Failed to delete category");
        return;
      }
      await refreshData();
      showToast("success", `Deleted category ${cat.name}.`);
    } catch {
      showToast("error", "Network error while deleting category.");
    }
  };

  const availableCount = products.filter((p) => p.isAvailable).length;
  const featuredCount = products.filter((p) => p.isFeatured).length;

  return (
    <div className="min-h-screen bg-[#F6F7F8] text-[#171717]">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 border-b border-neutral-800 bg-[#171717] text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <FlowGuardLogo variant="dark" compact />
            <span className="hidden sm:inline-block border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#BFC0C2]">
              Admin Dashboard
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-xs text-neutral-400">
              Signed in as <strong className="text-white">{username}</strong>
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-neutral-700 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:border-white hover:text-white transition-colors"
            >
              Public Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-[#D71920] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b31218] transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="border-t border-neutral-800 bg-[#1f1f1f]">
          <div className="mx-auto flex max-w-7xl gap-1 px-4 sm:px-6 lg:px-8">
            {[
              { id: "overview" as const, label: "Overview", icon: LayoutDashboard },
              { id: "products" as const, label: `Products (${products.length})`, icon: Package },
              { id: "categories" as const, label: `Categories (${categories.length})`, icon: FolderTree },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-colors",
                    active
                      ? "border-[#D71920] text-white"
                      : "border-transparent text-neutral-400 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toast && (
          <div
            className={cn(
              "mb-6 flex items-center gap-2.5 border p-4 text-sm font-medium",
              toast.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-red-200 bg-red-50 text-red-900"
            )}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0 text-[#D71920]" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-black tracking-tight text-neutral-900">
                  FlowGuard Catalogue Overview
                </h1>
                <p className="mt-1 text-sm text-neutral-600">
                  Manage automotive filter products, part numbers, images, and categories.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={openAddCategory}
                  className="inline-flex items-center gap-2 border border-neutral-300 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:border-neutral-900 transition-colors"
                >
                  <Plus className="h-4 w-4" /> Add Category
                </button>
                <button
                  type="button"
                  onClick={openAddProduct}
                  className="inline-flex items-center gap-2 bg-[#D71920] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b31218] transition-colors"
                >
                  <Plus className="h-4 w-4" /> Add Product
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="border border-neutral-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Total Products
                </p>
                <p className="mt-2 text-3xl font-black text-neutral-900">{products.length}</p>
              </div>
              <div className="border border-neutral-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Categories
                </p>
                <p className="mt-2 text-3xl font-black text-neutral-900">{categories.length}</p>
              </div>
              <div className="border border-neutral-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  In Stock
                </p>
                <p className="mt-2 text-3xl font-black text-emerald-700">{availableCount}</p>
              </div>
              <div className="border border-neutral-200 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Featured on Home
                </p>
                <p className="mt-2 text-3xl font-black text-[#D71920]">{featuredCount}</p>
              </div>
            </div>

            <div className="border border-neutral-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-neutral-900">Categories Summary</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("categories")}
                  className="text-xs font-bold uppercase tracking-wider text-[#D71920] hover:underline"
                >
                  Manage Categories
                </button>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((c) => (
                  <div key={c.id} className="border border-neutral-200 bg-[#F6F7F8] p-4">
                    <p className="font-bold text-neutral-900">{c.name}</p>
                    <p className="mt-1 font-mono text-xs text-neutral-500">
                      {c._count?.products ?? 0} product(s)
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search products by name, code, or category..."
                  className="h-10 w-full border border-neutral-300 bg-white pl-9 pr-3 text-sm focus:border-[#D71920] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={openAddProduct}
                className="inline-flex items-center gap-2 bg-[#D71920] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b31218] transition-colors"
              >
                <Plus className="h-4 w-4" /> Add Product
              </button>
            </div>

            <div className="overflow-x-auto border border-neutral-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-neutral-200 bg-neutral-50 text-xs font-bold uppercase tracking-wider text-neutral-600">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Code / SKU</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Availability</th>
                    <th className="px-4 py-3">Featured</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-neutral-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative h-11 w-11 shrink-0 border border-neutral-200 bg-neutral-100">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-bold text-neutral-900">{product.name}</p>
                            <p className="line-clamp-1 max-w-xs text-xs text-neutral-500">
                              {product.shortDescription}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-bold text-[#D71920]">
                        {product.code}
                      </td>
                      <td className="px-4 py-3 text-neutral-700">{product.category.name}</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => handleToggleAvailability(product)}
                          className={cn(
                            "px-2.5 py-1 text-xs font-bold uppercase tracking-wider border transition-colors",
                            product.isAvailable
                              ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                              : "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
                          )}
                        >
                          {product.isAvailable ? "In Stock" : "On Order"}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "text-xs font-semibold",
                            product.isFeatured ? "text-[#D71920]" : "text-neutral-400"
                          )}
                        >
                          {product.isFeatured ? "Featured" : "Standard"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditProduct(product)}
                            aria-label={`Edit ${product.name}`}
                            className="inline-flex items-center gap-1 border border-neutral-300 px-2.5 py-1.5 text-xs font-semibold text-neutral-700 hover:border-neutral-900"
                          >
                            <Pencil className="h-3.5 w-3.5" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product)}
                            aria-label={`Delete ${product.name}`}
                            className="inline-flex items-center gap-1 border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-[#D71920] hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === "categories" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-neutral-900">Manage Categories</h2>
              <button
                type="button"
                onClick={openAddCategory}
                className="inline-flex items-center gap-2 bg-[#D71920] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b31218] transition-colors"
              >
                <Plus className="h-4 w-4" /> Add Category
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex flex-col justify-between border border-neutral-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-neutral-900">{cat.name}</h3>
                      <span className="bg-neutral-100 px-2.5 py-1 font-mono text-xs font-bold text-neutral-700">
                        {cat._count?.products ?? 0} Products
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-neutral-400">/{cat.slug}</p>
                    {cat.description && (
                      <p className="mt-3 text-sm text-neutral-600">{cat.description}</p>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-neutral-100 pt-4">
                    <button
                      type="button"
                      onClick={() => openEditCategory(cat)}
                      className="inline-flex items-center gap-1.5 border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-700 hover:border-neutral-900"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat)}
                      className="inline-flex items-center gap-1.5 border border-red-200 px-3 py-1.5 text-xs font-semibold text-[#D71920] hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* PRODUCT ADD / EDIT MODAL */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <div className="my-8 w-full max-w-2xl border border-neutral-200 bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <h2 className="text-lg font-black text-neutral-900">
                {productForm.id ? "Edit Product" : "Add New FlowGuard Product"}
              </h2>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="p-1 text-neutral-500 hover:text-neutral-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) =>
                      setProductForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g. FG Air Filter"
                    className="mt-1 h-10 w-full border border-neutral-300 px-3 text-sm focus:border-[#D71920] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Product Code / SKU *
                  </label>
                  <input
                    type="text"
                    required
                    value={productForm.code}
                    onChange={(e) =>
                      setProductForm((prev) => ({
                        ...prev,
                        code: e.target.value.toUpperCase(),
                      }))
                    }
                    placeholder="e.g. FG-AF-001"
                    className="mt-1 h-10 w-full border border-neutral-300 px-3 font-mono text-sm focus:border-[#D71920] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Category *
                  </label>
                  <select
                    required
                    value={productForm.categoryId}
                    onChange={(e) =>
                      setProductForm((prev) => ({ ...prev, categoryId: e.target.value }))
                    }
                    className="mt-1 h-10 w-full border border-neutral-300 bg-white px-3 text-sm focus:border-[#D71920] focus:outline-none"
                  >
                    <option value="">Select category...</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Product Image *
                  </label>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      type="text"
                      required
                      value={productForm.image}
                      onChange={(e) =>
                        setProductForm((prev) => ({ ...prev, image: e.target.value }))
                      }
                      className="h-10 flex-1 border border-neutral-300 px-3 text-xs focus:border-[#D71920] focus:outline-none"
                    />
                    <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 border border-neutral-300 bg-neutral-50 px-3 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:border-[#D71920]">
                      {isUploadingImage ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                      Upload
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={productForm.shortDescription}
                  onChange={(e) =>
                    setProductForm((prev) => ({
                      ...prev,
                      shortDescription: e.target.value,
                    }))
                  }
                  className="mt-1 h-10 w-full border border-neutral-300 px-3 text-sm focus:border-[#D71920] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Detailed Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={productForm.detailedDescription}
                  onChange={(e) =>
                    setProductForm((prev) => ({
                      ...prev,
                      detailedDescription: e.target.value,
                    }))
                  }
                  className="mt-1 w-full border border-neutral-300 p-3 text-sm focus:border-[#D71920] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Key Features (one per line)
                </label>
                <textarea
                  rows={3}
                  value={productForm.featuresText}
                  onChange={(e) =>
                    setProductForm((prev) => ({ ...prev, featuresText: e.target.value }))
                  }
                  placeholder="Uniformly pleated media&#10;Durable polyurethane seal"
                  className="mt-1 w-full border border-neutral-300 p-3 text-sm focus:border-[#D71920] focus:outline-none"
                />
              </div>

              {/* Specifications Key-Value Rows */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Technical Specifications
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setSpecRows((prev) => [...prev, { key: "", value: "" }])
                    }
                    className="text-xs font-bold text-[#D71920] hover:underline"
                  >
                    + Add Spec Row
                  </button>
                </div>
                <div className="mt-2 space-y-2">
                  {specRows.map((row, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Spec Name"
                        value={row.key}
                        onChange={(e) => {
                          const next = [...specRows];
                          next[index].key = e.target.value;
                          setSpecRows(next);
                        }}
                        className="h-9 w-2/5 border border-neutral-300 px-2.5 text-xs focus:border-[#D71920] focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Value"
                        value={row.value}
                        onChange={(e) => {
                          const next = [...specRows];
                          next[index].value = e.target.value;
                          setSpecRows(next);
                        }}
                        className="h-9 flex-1 border border-neutral-300 px-2.5 text-xs focus:border-[#D71920] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setSpecRows((prev) => prev.filter((_, i) => i !== index))
                        }
                        className="px-2 text-neutral-400 hover:text-[#D71920]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Compatibility Guidance (Optional)
                </label>
                <input
                  type="text"
                  value={productForm.compatibility}
                  onChange={(e) =>
                    setProductForm((prev) => ({
                      ...prev,
                      compatibility: e.target.value,
                    }))
                  }
                  className="mt-1 h-10 w-full border border-neutral-300 px-3 text-sm focus:border-[#D71920] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-6 border-t border-neutral-200 pt-4">
                <label className="inline-flex items-center gap-2 text-sm font-medium text-neutral-800">
                  <input
                    type="checkbox"
                    checked={productForm.isAvailable}
                    onChange={(e) =>
                      setProductForm((prev) => ({
                        ...prev,
                        isAvailable: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#D71920]"
                  />
                  Available (In Stock)
                </label>

                <label className="inline-flex items-center gap-2 text-sm font-medium text-neutral-800">
                  <input
                    type="checkbox"
                    checked={productForm.isFeatured}
                    onChange={(e) =>
                      setProductForm((prev) => ({
                        ...prev,
                        isFeatured: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-[#D71920]"
                  />
                  Featured on Homepage
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-neutral-200 pt-4">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="border border-neutral-300 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:border-neutral-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingProduct}
                  className="inline-flex items-center gap-2 bg-[#D71920] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b31218] disabled:opacity-60"
                >
                  {isSavingProduct ? "Saving..." : productForm.id ? "Update Product" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY ADD / EDIT MODAL */}
      {categoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md border border-neutral-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <h2 className="text-lg font-black text-neutral-900">
                {categoryForm.id ? "Edit Category" : "Add New Category"}
              </h2>
              <button
                type="button"
                onClick={() => setCategoryModalOpen(false)}
                className="p-1 text-neutral-500 hover:text-neutral-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) =>
                    setCategoryForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="e.g. Hydraulic Filters"
                  className="mt-1 h-10 w-full border border-neutral-300 px-3 text-sm focus:border-[#D71920] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={categoryForm.description}
                  onChange={(e) =>
                    setCategoryForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="mt-1 w-full border border-neutral-300 p-3 text-sm focus:border-[#D71920] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Category Image Path
                </label>
                <input
                  type="text"
                  value={categoryForm.image}
                  onChange={(e) =>
                    setCategoryForm((prev) => ({ ...prev, image: e.target.value }))
                  }
                  className="mt-1 h-10 w-full border border-neutral-300 px-3 text-xs focus:border-[#D71920] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-neutral-200 pt-4">
                <button
                  type="button"
                  onClick={() => setCategoryModalOpen(false)}
                  className="border border-neutral-300 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingCategory}
                  className="bg-[#D71920] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b31218] disabled:opacity-60"
                >
                  {isSavingCategory ? "Saving..." : categoryForm.id ? "Update Category" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
