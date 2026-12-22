export const COMPANY_INFO = {
  brandName: "FlowGuard Filters",
  shortBrand: "FlowGuard",
  legalName: "FLOW GUARD AUTO ACCESSORIES TRADING L.L.C.",
  building: "AL MEZAN",
  location: "Muhaisanah Fourth",
  plotNumber: "21-0",
  phone: "+91 8891003031",
  phoneHref: "tel:+918891003031",
  whatsappNumber: "918891003031",
  tagline: "QUALITY FILTRATION FOR A CLEANER TOMORROW",
  category: "Automotive Filters",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`;
}

export interface ProductEnquiryDetails {
  categoryName?: string;
  imageUrl?: string;
  productUrl?: string;
  specifications?: Record<string, string>;
  isAvailable?: boolean;
}

export function buildProductEnquiryMessage(
  productName: string,
  productCode: string,
  details?: ProductEnquiryDetails
): string {
  const lines: string[] = [
    "*FlowGuard Filters — Product Enquiry*",
    "",
    `*Product:* ${productName}`,
    `*Part Code / SKU:* ${productCode}`,
  ];

  if (details?.categoryName) {
    lines.push(`*Category:* ${details.categoryName}`);
  }
  if (typeof details?.isAvailable === "boolean") {
    lines.push(`*Availability:* ${details.isAvailable ? "In Stock" : "Available on Order"}`);
  }

  const specs = details?.specifications || {};
  if (specs["Fleetguard Ref."]) {
    lines.push(`*Fleetguard Ref.:* ${specs["Fleetguard Ref."]}`);
  }
  if (specs["OEM No."]) {
    lines.push(`*OEM No.:* ${specs["OEM No."]}`);
  }

  if (details?.productUrl) {
    lines.push(`*Product Link:* ${details.productUrl}`);
  }
  if (details?.imageUrl) {
    lines.push(`*Product Image:* ${details.imageUrl}`);
  }

  lines.push("", "Please share availability and wholesale pricing details.");
  return lines.join("\n");
}
