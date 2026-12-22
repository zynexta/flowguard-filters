import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { getCategories, getEnquiries, getProducts } from "@/lib/catalogue";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [categories, products, enquiries] = await Promise.all([
    getCategories(),
    getProducts(),
    getEnquiries(),
  ]);

  return (
    <AdminDashboardClient
      username={session.username}
      initialCategories={categories}
      initialProducts={products}
      initialEnquiries={enquiries}
    />
  );
}
