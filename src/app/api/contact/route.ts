import { NextRequest, NextResponse } from "next/server";
import { contactEnquirySchema } from "@/lib/validators";
import { buildWhatsAppUrl } from "@/lib/constants";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = contactEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check all required fields", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, company, phone, email, productCode, message } = parsed.data;
    const summaryLines = [
      `New FlowGuard Enquiry`,
      `Name: ${name}`,
      company ? `Company: ${company}` : null,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      productCode ? `Product Code: ${productCode}` : null,
      `Message: ${message}`,
    ].filter(Boolean);

    const whatsappUrl = buildWhatsAppUrl(summaryLines.join("\n"));

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been prepared. You can also send it directly via WhatsApp for immediate response.",
      whatsappUrl,
    });
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "Failed to process enquiry" },
      { status: 500 }
    );
  }
}
