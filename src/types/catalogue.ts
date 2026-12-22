export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  _count?: {
    products: number;
  };
}

export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  code: string;
  shortDescription: string;
  detailedDescription: string;
  image: string;
  features: string[];
  specifications: Record<string, string>;
  compatibility: string | null;
  isAvailable: boolean;
  isFeatured: boolean;
  categoryId: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface EnquiryDTO {
  id: string;
  name: string;
  company: string | null;
  phone: string;
  email: string | null;
  productCode: string | null;
  message: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}
