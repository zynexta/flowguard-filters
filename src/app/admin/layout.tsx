import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Admin Portal | FlowGuard Filters",
    template: "%s | FlowGuard Admin",
  },
  description:
    "FlowGuard Filters Catalogue Management & Enquiries Portal for FLOW GUARD AUTO ACCESSORIES TRADING L.L.C.",
  openGraph: {
    type: "website",
    siteName: "FlowGuard Filters Admin",
    title: "Admin Portal | FlowGuard Filters",
    description:
      "Manage FlowGuard automotive & water filter products, categories, and customer enquiries.",
    images: [
      {
        url: "/images/og-admin.jpg",
        width: 1200,
        height: 675,
        type: "image/jpeg",
        alt: "FlowGuard Filters Admin Portal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Admin Portal | FlowGuard Filters",
    description:
      "Manage FlowGuard automotive & water filter products, categories, and customer enquiries.",
    images: ["/images/og-admin.jpg"],
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
