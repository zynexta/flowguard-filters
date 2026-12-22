# FlowGuard Filters — Automotive & Water Filtration Catalogue

**FlowGuard Auto Accessories Trading L.L.C.** (Muhaisanah Fourth, Dubai) — B2B & wholesale filtration catalogue web application built with Next.js, Prisma, PostgreSQL, and Cloudinary.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & UI:** Tailwind CSS 4, Framer Motion, Lucide React
- **Database & ORM:** PostgreSQL (Neon / Local `@prisma/dev`) + Prisma 7 (`@prisma/adapter-pg`)
- **Media Storage:** Cloudinary (auto-resize & `f_auto,q_auto` optimization, automatic cleanup on delete/replace)
- **Validation:** Zod

## Key Features

- **Product & Category Catalogue:** 6 categories (*Air Filters, Oil Filters, Fuel Filters, Cabin / AC Filters, Coolant Filters, Inline Water Filter Cartridges*) with 152+ seeded SKUs.
- **Cross-Reference Search:** Instant search by **FlowGuard Code** (`FGO14000NN`, `FG-WF-001`), **Fleetguard Reference** (`LF14000NN`), **OEM Number** (`P559000`), product name, or category.
- **Direct WhatsApp & Trade Enquiries:** Structured WhatsApp enquiry links with product details & image URL, plus database-backed contact enquiries.
- **Admin Dashboard (`/admin`):**
  - Sidebar navigation (*Overview, Products, Categories, Enquiries*)
  - Product & category CRUD with Cloudinary image upload & live preview
  - Category-based filtering & search
  - Customer enquiry status tracking (`NEW`, `CONTACTED`, `CLOSED`)

## Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://..."

# Cloudinary (image upload, optimization & cleanup)
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"

# Admin Authentication (override defaults in production)
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="your_strong_password"
AUTH_SECRET="your_32_plus_char_random_secret"
```

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma Client
npm run db:generate

# 3. Push schema & seed database
npm run db:push
npm run db:seed

# 4. Start development server
npm run dev
```

*(If developing offline without a cloud Postgres URL, run `npm run db:dev` in a separate terminal for a local PostgreSQL instance.)*

## Verification Commands

```bash
npm run lint    # ESLint check
npm run build   # Production build + TypeScript check
```

## Deployment (Neon + Vercel / VPS)

1. Provision a PostgreSQL database (e.g., **Neon**) and set `DATABASE_URL`.
2. Push schema and seed data (`npm run db:push && npm run db:seed`).
3. Deploy to **Vercel** (or **Hostinger VPS** with PM2/Coolify) with all environment variables configured.
