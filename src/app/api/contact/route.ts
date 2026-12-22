import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { contactEnquirySchema } from "@/lib/validators";
import { buildWhatsAppUrl } from "@/lib/constants";

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ enquiries });
  } catch (error) {
    console.error("GET /api/contact error:", error);
    return NextResponse.json(
      { error: "Failed to fetch enquiries" },
      { status: 500 }
    );
  }
}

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

    const enquiry = await prisma.enquiry.create({
      data: {
        name,
        company: company || null,
        phone,
        email: email || null,
        productCode: productCode || null,
        message,
        status: "NEW",
      },
    });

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

    return NextResponse.json(
      {
        success: true,
        enquiry,
        message:
          "Your enquiry has been saved and received by our team. You can also send it via WhatsApp for immediate response.",
        whatsappUrl,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "Failed to process enquiry" },
      { status: 500 }
    );
  }
}
