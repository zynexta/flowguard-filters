import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FlowGuard Filters | Quality Filtration For A Cleaner Tomorrow",
    template: "%s | FlowGuard Filters",
  },
  description:
    "FlowGuard Filters by FLOW GUARD AUTO ACCESSORIES TRADING L.L.C. — Automotive air, oil, fuel, and cabin/AC filtration solutions engineered for dependable performance.",
  keywords: [
    "FlowGuard Filters",
    "Automotive Filters",
    "Air Filters",
    "Oil Filters",
    "Fuel Filters",
    "Cabin AC Filters",
    "FLOW GUARD AUTO ACCESSORIES TRADING L.L.C.",
    "Muhaisanah Fourth",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "FlowGuard Filters",
    title: "FlowGuard Filters | Quality Filtration For A Cleaner Tomorrow",
    description:
      "Automotive air, oil, fuel, and cabin/AC filtration solutions by FLOW GUARD AUTO ACCESSORIES TRADING L.L.C.",
    images: [
      {
        url: "/images/hero-1.jpg",
        width: 1200,
        height: 675,
        alt: "FlowGuard Automotive Filters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FlowGuard Filters | Quality Filtration For A Cleaner Tomorrow",
    description:
      "Automotive air, oil, fuel, and cabin/AC filtration solutions by FLOW GUARD AUTO ACCESSORIES TRADING L.L.C.",
    images: ["/images/hero-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#171717]">
        {children}
      </body>
    </html>
  );
}
