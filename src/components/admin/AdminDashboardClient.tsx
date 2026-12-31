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
  Menu,
  MessageSquare,
  Phone,
  Mail,
} from "lucide-react";
import { FlowGuardLogo } from "@/components/brand/FlowGuardLogo";
import type { CategoryDTO, EnquiryDTO, ProductDTO } from "@/types/catalogue";
import { cn } from "@/lib/utils";

interface AdminDashboardClientProps {
  username: string;
  initialProducts: ProductDTO[];
  initialCategories: CategoryDTO[];
  initialEnquiries: EnquiryDTO[];
}

type AdminTab = "overview" | "products" | "categories" | "enquiries";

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
  initialEnquiries,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState<ProductDTO[]>(initialProducts);
  const [categories, setCategories] = useState<CategoryDTO[]>(initialCategories);
  const [enquiries, setEnquiries] = useState<EnquiryDTO[]>(initialEnquiries);
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<string>("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("all");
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
    const [prodRes, catRes, enqRes] = await Promise.all([
      fetch("/api/products"),
      fetch("/api/categories"),
      fetch("/api/contact"),
    ]);
    if (prodRes.ok) {
      const pData = await prodRes.json();
      setProducts(pData.products || []);
    }
    if (catRes.ok) {
      const cData = await catRes.json();
      setCategories(cData.categories || []);
    }
    if (enqRes.ok) {
      const eData = await enqRes.json();
      setEnquiries(eData.enquiries || []);
    }
  };

  const handleUpdateEnquiryStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        showToast("error", "Failed to update enquiry status");
        return;
      }
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      showToast("success", `Enquiry marked as ${status}.`);
    } catch {
      showToast("error", "Network error updating enquiry.");
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!confirm("Delete this customer enquiry?")) return;
    try {
      const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
      if (!res.ok) {
        showToast("error", "Failed to delete enquiry");
        return;
      }
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      showToast("success", "Enquiry deleted.");
    } catch {
      showToast("error", "Network error deleting enquiry.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory =
        selectedCategoryFilter === "all" || p.categoryId === selectedCategoryFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q) ||
        (p.compatibility?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [products, searchTerm, selectedCategoryFilter]);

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

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "product" | "category" = "product"
  ) => {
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
      if (target === "category") {
        setCategoryForm((prev) => ({ ...prev, image: data.url }));
        showToast("success", "Category image uploaded successfully.");
      } else {
        setProductForm((prev) => ({ ...prev, image: data.url }));
        showToast("success", "Product image uploaded successfully.");
      }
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
        const fieldErrors = data.details?.fieldErrors as Record<string, string[]> | undefined;
        const firstFieldMsg = fieldErrors
          ? Object.values(fieldErrors).flat().find(Boolean)
          : undefined;
        showToast("error", firstFieldMsg || data.error || "Failed to save product");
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

  const navItems = [
    { id: "overview" as const, label: "Overview", icon: LayoutDashboard, count: null },
    { id: "products" as const, label: "Products", icon: Package, count: products.length },
    { id: "categories" as const, label: "Categories", icon: FolderTree, count: categories.length },
    { id: "enquiries" as const, label: "Enquiries", icon: MessageSquare, count: enquiries.length },
  ];

  const handleSelectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F7F8] text-[#171717] lg:flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-neutral-800 bg-[#171717] text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shrink-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-neutral-800 px-5">
          <FlowGuardLogo variant="dark" compact />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="p-1 text-neutral-400 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-neutral-800 px-5 py-3">
          <span className="inline-block border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#BFC0C2]">
            Admin Portal
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto space-y-1 px-3 py-4">
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
            Management
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={cn(
                  "flex w-full items-center justify-between px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors",
                  active
                    ? "bg-[#8B1218] text-white"
                    : "text-neutral-300 hover:bg-neutral-800/80 hover:text-white"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.count !== null && (
                  <span
                    className={cn(
                      "px-2 py-0.5 font-mono text-[11px] font-bold",
                      active ? "bg-black/25 text-white" : "bg-neutral-800 text-neutral-300"
                    )}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-6">
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
              Quick Actions
            </p>
            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                openAddProduct();
              }}
              className="flex w-full items-center gap-2.5 px-3 py-2.5 text-xs font-semibold text-neutral-300 hover:bg-neutral-800/80 hover:text-white transition-colors"
            >
              <Plus className="h-4 w-4 text-[#8B1218]" />
              <span>Add New Product</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                openAddCategory();
              }}
              className="flex w-full items-center gap-2.5 px-3 py-2.5 text-xs font-semibold text-neutral-300 hover:bg-neutral-800/80 hover:text-white transition-colors"
            >
              <Plus className="h-4 w-4 text-[#8B1218]" />
              <span>Add New Category</span>
            </button>
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-neutral-800 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Signed in as</span>
            <strong className="text-white">{username}</strong>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center justify-center gap-1.5 border border-neutral-700 px-2.5 py-2 text-[11px] font-semibold text-neutral-200 hover:border-white hover:text-white transition-colors"
            >
              Site <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 bg-[#8B1218] px-2.5 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
            >
              <LogOut className="h-3 w-3" /> Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-800 bg-[#171717] px-4 text-white lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
            <span>Menu</span>
          </button>
          <FlowGuardLogo variant="dark" compact />
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1 border border-neutral-700 px-2.5 py-1 text-[11px] font-semibold text-neutral-200"
          >
            Site <ExternalLink className="h-3 w-3" />
          </Link>
        </header>

        {/* Desktop Top Utility Bar */}
        <div className="sticky top-0 z-20 hidden lg:flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-500">
            <span>FlowGuard Admin</span>
            <span>/</span>
            <span className="text-[#8B1218]">{activeTab}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-700 hover:border-neutral-900 transition-colors"
            >
              View Public Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-[#8B1218] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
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
              <AlertCircle className="h-5 w-5 shrink-0 text-[#8B1218]" />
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
                  Manage automotive &amp; water filter products, part numbers, images, and categories.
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
                  className="inline-flex items-center gap-2 bg-[#8B1218] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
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
                <p className="mt-2 text-3xl font-black text-[#8B1218]">{featuredCount}</p>
              </div>
            </div>

            <div className="border border-neutral-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-neutral-900">Categories Summary</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("categories")}
                  className="text-xs font-bold uppercase tracking-wider text-[#8B1218] hover:underline"
                >
                  Manage Categories
                </button>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategoryFilter(c.id);
                      setActiveTab("products");
                    }}
                    className="border border-neutral-200 bg-[#F6F7F8] p-4 text-left transition-colors hover:border-[#8B1218]"
                  >
                    <p className="font-bold text-neutral-900">{c.name}</p>
                    <p className="mt-1 font-mono text-xs text-neutral-500">
                      {c._count?.products ?? 0} product(s)
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search name, FlowGuard code, or OEM..."
                    className="h-10 w-full border border-neutral-300 bg-white pl-9 pr-3 text-sm focus:border-[#8B1218] focus:outline-none"
                  />
                </div>
                <select
                  value={selectedCategoryFilter}
                  onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                  aria-label="Filter products by category"
                  className="h-10 border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-800 focus:border-[#8B1218] focus:outline-none sm:w-56"
                >
                  <option value="all">All Categories ({products.length})</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({cat._count?.products ?? 0})
                    </option>
                  ))}
                </select>
                {(searchTerm || selectedCategoryFilter !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategoryFilter("all");
                    }}
                    className="inline-flex h-10 items-center gap-1 border border-neutral-300 bg-white px-3 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:border-[#8B1218] hover:text-[#8B1218]"
                  >
                    <X className="h-3.5 w-3.5" /> Reset
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={openAddProduct}
                className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#8B1218] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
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
                      <td className="px-4 py-3 font-mono text-xs font-bold text-[#8B1218]">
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
                            product.isFeatured ? "text-[#8B1218]" : "text-neutral-400"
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
                            className="inline-flex items-center gap-1 border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-[#8B1218] hover:bg-red-50"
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
                className="inline-flex items-center gap-2 bg-[#8B1218] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] transition-colors"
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
                  <div className="flex items-start gap-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-neutral-200 bg-[#F7F7F7]">
                      {cat.image ? (
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-neutral-300">
                          <FolderTree className="h-7 w-7" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate text-lg font-bold text-neutral-900">
                          {cat.name}
                        </h3>
                        <span className="shrink-0 bg-neutral-100 px-2.5 py-1 font-mono text-xs font-bold text-neutral-700">
                          {cat._count?.products ?? 0} Products
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-neutral-400">/{cat.slug}</p>
                      {cat.description && (
                        <p className="mt-2 line-clamp-2 text-sm text-neutral-600">
                          {cat.description}
                        </p>
                      )}
                    </div>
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
                      className="inline-flex items-center gap-1.5 border border-red-200 px-3 py-1.5 text-xs font-semibold text-[#8B1218] hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-black text-neutral-900">Customer Enquiries</h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Trade &amp; product enquiries submitted through the website contact form.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["ALL", "NEW", "CONTACTED", "CLOSED"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setEnquiryStatusFilter(status)}
                    className={cn(
                      "border px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors",
                      enquiryStatusFilter === status
                        ? "border-[#8B1218] bg-[#8B1218] text-white"
                        : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900"
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const visibleEnquiries =
                enquiryStatusFilter === "ALL"
                  ? enquiries
                  : enquiries.filter((e) => e.status === enquiryStatusFilter);

              if (visibleEnquiries.length === 0) {
                return (
                  <div className="border border-dashed border-neutral-300 bg-white p-12 text-center">
                    <MessageSquare className="mx-auto h-10 w-10 text-neutral-300" />
                    <p className="mt-3 text-sm font-medium text-neutral-600">
                      No enquiries found{enquiryStatusFilter !== "ALL" ? ` with status ${enquiryStatusFilter}` : ""}.
                    </p>
                  </div>
                );
              }

              return (
                <div className="space-y-4">
                  {visibleEnquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="border border-neutral-200 bg-white p-5 sm:p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-base font-bold text-neutral-900">
                              {enq.name}
                            </h3>
                            {enq.company && (
                              <span className="text-xs font-medium text-neutral-500">
                                — {enq.company}
                              </span>
                            )}
                            {enq.productCode && (
                              <span className="bg-[#171717] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                                {enq.productCode}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-neutral-600">
                            <a
                              href={`tel:${enq.phone}`}
                              className="inline-flex items-center gap-1 font-semibold text-[#8B1218] hover:underline"
                            >
                              <Phone className="h-3.5 w-3.5" />
                              {enq.phone}
                            </a>
                            {enq.email && (
                              <a
                                href={`mailto:${enq.email}`}
                                className="inline-flex items-center gap-1 hover:text-neutral-900 hover:underline"
                              >
                                <Mail className="h-3.5 w-3.5" />
                                {enq.email}
                              </a>
                            )}
                            <span className="font-mono text-[11px] text-neutral-400">
                              {new Date(enq.createdAt).toLocaleString()}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            value={enq.status}
                            onChange={(e) => handleUpdateEnquiryStatus(enq.id, e.target.value)}
                            aria-label="Enquiry status"
                            className={cn(
                              "h-8 border px-2.5 text-xs font-bold uppercase tracking-wider focus:outline-none",
                              enq.status === "NEW"
                                ? "border-amber-300 bg-amber-50 text-amber-800"
                                : enq.status === "CONTACTED"
                                ? "border-blue-300 bg-blue-50 text-blue-800"
                                : "border-emerald-300 bg-emerald-50 text-emerald-800"
                            )}
                          >
                            <option value="NEW">NEW</option>
                            <option value="CONTACTED">CONTACTED</option>
                            <option value="CLOSED">CLOSED</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => handleDeleteEnquiry(enq.id)}
                            className="inline-flex h-8 items-center gap-1 border border-red-200 px-2.5 text-xs font-semibold text-[#8B1218] hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Delete
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 border-t border-neutral-100 pt-3 text-sm leading-relaxed text-neutral-700 whitespace-pre-line">
                        {enq.message}
                      </p>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        )}
        </main>
      </div>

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
                    className="mt-1 h-10 w-full border border-neutral-300 px-3 text-sm focus:border-[#8B1218] focus:outline-none"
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
                    className="mt-1 h-10 w-full border border-neutral-300 px-3 font-mono text-sm focus:border-[#8B1218] focus:outline-none"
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
                    className="mt-1 h-10 w-full border border-neutral-300 bg-white px-3 text-sm focus:border-[#8B1218] focus:outline-none"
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
                      className="h-10 flex-1 border border-neutral-300 px-3 text-xs focus:border-[#8B1218] focus:outline-none"
                    />
                    <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 border border-neutral-300 bg-neutral-50 px-3 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:border-[#8B1218]">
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
                  {productForm.image && (
                    <div className="mt-2 flex items-center gap-3 border border-neutral-200 bg-[#F7F7F7] p-2">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden border border-neutral-200 bg-white">
                        <Image
                          src={productForm.image}
                          alt="Product preview"
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <span className="truncate font-mono text-[11px] text-neutral-600">
                        {productForm.image}
                      </span>
                    </div>
                  )}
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
                  className="mt-1 h-10 w-full border border-neutral-300 px-3 text-sm focus:border-[#8B1218] focus:outline-none"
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
                  className="mt-1 w-full border border-neutral-300 p-3 text-sm focus:border-[#8B1218] focus:outline-none"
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
                  className="mt-1 w-full border border-neutral-300 p-3 text-sm focus:border-[#8B1218] focus:outline-none"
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
                    className="text-xs font-bold text-[#8B1218] hover:underline"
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
                        className="h-9 w-2/5 border border-neutral-300 px-2.5 text-xs focus:border-[#8B1218] focus:outline-none"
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
                        className="h-9 flex-1 border border-neutral-300 px-2.5 text-xs focus:border-[#8B1218] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setSpecRows((prev) => prev.filter((_, i) => i !== index))
                        }
                        className="px-2 text-neutral-400 hover:text-[#8B1218]"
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
                  className="mt-1 h-10 w-full border border-neutral-300 px-3 text-sm focus:border-[#8B1218] focus:outline-none"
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
                    className="h-4 w-4 accent-[#8B1218]"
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
                    className="h-4 w-4 accent-[#8B1218]"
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
                  className="inline-flex items-center gap-2 bg-[#8B1218] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] disabled:opacity-60"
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
                  className="mt-1 h-10 w-full border border-neutral-300 px-3 text-sm focus:border-[#8B1218] focus:outline-none"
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
                  className="mt-1 w-full border border-neutral-300 p-3 text-sm focus:border-[#8B1218] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Category Image
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={categoryForm.image}
                    onChange={(e) =>
                      setCategoryForm((prev) => ({ ...prev, image: e.target.value }))
                    }
                    placeholder="/images/..."
                    className="h-10 flex-1 border border-neutral-300 px-3 text-xs focus:border-[#8B1218] focus:outline-none"
                  />
                  <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 border border-neutral-300 bg-neutral-50 px-3 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:border-[#8B1218]">
                    {isUploadingImage ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    Upload
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp"
                      onChange={(e) => handleImageUpload(e, "category")}
                      className="hidden"
                    />
                  </label>
                </div>
                {categoryForm.image && (
                  <div className="mt-2.5 flex items-center gap-3 border border-neutral-200 bg-[#F7F7F7] p-2">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-neutral-200 bg-white">
                      <Image
                        src={categoryForm.image}
                        alt="Category preview"
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <span className="truncate font-mono text-[11px] text-neutral-600">
                      {categoryForm.image}
                    </span>
                  </div>
                )}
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
                  className="bg-[#8B1218] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#680C11] disabled:opacity-60"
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
