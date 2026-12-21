export const COMPANY_INFO = {
  brandName: "FlowGuard Filters",
  shortBrand: "FlowGuard",
  legalName: "FLOW GUARD AUTO ACCESSORIES TRADING L.L.C.",
  building: "AL MEZAN",
  location: "Muhaisanah Fourth",
  plotNumber: "21-0",
  phone: "+971 54 44 00 973",
  phoneHref: "tel:+971544400973",
  whatsappNumber: "971544400973",
  tagline: "QUALITY FILTRATION FOR A CLEANER TOMORROW",
  category: "Automotive Filters",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`;
}

export function buildProductEnquiryMessage(productName: string, productCode: string): string {
  return `Hello FlowGuard Filters, I would like to enquire about ${productName} (Product Code: ${productCode}). Please share availability and pricing details.`;
}
