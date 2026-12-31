import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Category name must be at least 2 characters").max(80),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens")
    .optional(),
  description: z.string().trim().max(500).optional().nullable(),
  image: z.string().trim().max(500).optional().nullable(),
});

export const categoryUpdateSchema = categorySchema.partial();

export const productSchema = z.object({
  name: z.string().trim().min(2, "Product name is required").max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens")
    .optional(),
  code: z.string().trim().min(2, "Product code / SKU is required").max(60),
  shortDescription: z.string().trim().min(2, "Short description must be at least 2 characters").max(320),
  detailedDescription: z.string().trim().min(2, "Detailed description must be at least 2 characters").max(4000),
  image: z.string().trim().min(1, "Product image is required").max(500),
  features: z.array(z.string().trim().min(1)).default([]),
  specifications: z.record(z.string(), z.string()).default({}),
  compatibility: z.string().trim().max(1000).optional().nullable(),
  isAvailable: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  categoryId: z.string().trim().min(1, "Category is required"),
});

export const productUpdateSchema = productSchema.partial();

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  company: z.string().trim().max(120).optional().default(""),
  phone: z.string().trim().min(6, "Phone number is required").max(40),
  email: z.string().trim().email("Valid email is required").optional().or(z.literal("")),
  productCode: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().min(5, "Please enter your enquiry message").max(2000),
});
