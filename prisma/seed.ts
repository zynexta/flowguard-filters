import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const CATEGORIES = [
  {
    name: "Air Filters",
    slug: "air-filters",
    description:
      "High-airflow pleated engine air filters designed to capture airborne dust, sand, and debris before intake.",
    image: "/images/product-air-filter.jpg",
  },
  {
    name: "Oil Filters",
    slug: "oil-filters",
    description:
      "Spin-on and heavy-duty engine oil filters engineered for consistent oil flow and reliable contaminant retention.",
    image: "/images/product-oil-filter.jpg",
  },
  {
    name: "Fuel Filters",
    slug: "fuel-filters",
    description:
      "Precision petrol and diesel fuel filtration elements protecting injectors and fuel pumps from particulates.",
    image: "/images/product-fuel-filter.jpg",
  },
  {
    name: "Cabin / AC Filters",
    slug: "cabin-ac-filters",
    description:
      "Particulate and activated-carbon cabin air filters supporting cleaner interior airflow and HVAC efficiency.",
    image: "/images/product-cabin-filter.jpg",
  },
];

async function main() {
  console.log("Seeding FlowGuard Filters database...");

  const categoryMap: Record<string, string> = {};

  for (const cat of CATEGORIES) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        image: cat.image,
      },
      create: cat,
    });
    categoryMap[cat.slug] = record.id;
  }

  const PRODUCTS = [
    {
      name: "FG Air Filter",
      slug: "fg-air-filter",
      code: "FG-AF-001",
      categoryId: categoryMap["air-filters"],
      image: "/images/product-air-filter.jpg",
      shortDescription:
        "Pleated panel engine air filter engineered for balanced airflow and dependable dust retention in daily driving conditions.",
      detailedDescription:
        "The FlowGuard FG Air Filter (FG-AF-001) utilizes uniformly spaced, resin-impregnated cellulose pleats bonded into a durable polyurethane perimeter seal. Designed to restrict abrasive airborne particles from entering the intake manifold while maintaining steady engine breathing.",
      features: [
        "Uniformly pleated high-capacity filtration media",
        "Flexible polyurethane perimeter gasket for secure housing seal",
        "Low intake restriction supporting responsive throttle performance",
        "Built for dusty regional and urban road conditions",
      ],
      specifications: {
        "Part Number": "FG-AF-001",
        "Filter Architecture": "Rectangular Panel Element",
        "Media Type": "Pleated Cellulose Composite",
        "Seal Material": "Molded Polyurethane",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Passenger vehicle intake applications. Contact FlowGuard technical support with your OEM part number to confirm exact housing dimensions.",
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: "FG Heavy Duty Air Filter",
      slug: "fg-heavy-duty-air-filter",
      code: "FG-AF-002",
      categoryId: categoryMap["air-filters"],
      image: "/images/product-air-filter.jpg",
      shortDescription:
        "Reinforced heavy-duty air filtration element built for high-load engines operating in demanding environments.",
      detailedDescription:
        "Engineered for high-dust environments and extended operating cycles, the FG Heavy Duty Air Filter (FG-AF-002) combines deep-pleat filtration media with a reinforced structural frame to resist pleat collapse under heavy intake vacuum.",
      features: [
        "Reinforced pleat stabilization against high intake airflow",
        "High dust-holding capacity for demanding environments",
        "Heavy-gauge sealing rim prevents unfiltered bypass",
        "Reliable protection for turbo and naturally aspirated engines",
      ],
      specifications: {
        "Part Number": "FG-AF-002",
        "Filter Architecture": "Heavy-Duty Panel / Intake Element",
        "Media Type": "High-Density Reinforced Media",
        "Duty Class": "Heavy Duty Performance",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Heavy-duty SUV, pickup, and light-truck applications. Verify dimensions or cross-reference code before ordering.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "FG Commercial Vehicle Air Filter",
      slug: "fg-commercial-vehicle-air-filter",
      code: "FG-AF-003",
      categoryId: categoryMap["air-filters"],
      image: "/images/product-air-filter.jpg",
      shortDescription:
        "High-capacity commercial fleet air filter built to protect diesel and transport engines under continuous operation.",
      detailedDescription:
        "The FG Commercial Vehicle Air Filter (FG-AF-003) is designed for fleet operators and commercial transport vehicles requiring consistent intake protection across long-haul and stop-and-go duty cycles.",
      features: [
        "Deep-bed filtration media for extended service intervals",
        "Structural support frame built for commercial vibration",
        "Consistent airflow delivery under sustained load",
        "Individually boxed for fleet maintenance stock",
      ],
      specifications: {
        "Part Number": "FG-AF-003",
        "Filter Architecture": "Commercial Intake Element",
        "Application Class": "Commercial & Fleet Vehicles",
        "Housing Seal": "Compression Elastomer Gasket",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Commercial transport and fleet vehicles. Share your vehicle model or existing filter reference with our team for fitment verification.",
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: "FG Engine Oil Filter",
      slug: "fg-engine-oil-filter",
      code: "FG-OF-001",
      categoryId: categoryMap["oil-filters"],
      image: "/images/product-oil-filter.jpg",
      shortDescription:
        "Spin-on automotive engine oil filter built to trap carbon, metallic wear particles, and sludge throughout oil change intervals.",
      detailedDescription:
        "The FlowGuard FG Engine Oil Filter (FG-OF-001) features a corrosion-resistant steel canister, precision-threaded baseplate, and high-efficiency pleated media to keep engine oil clean and maintain stable lubrication pressure.",
      features: [
        "Heavy-duty steel canister with corrosion-resistant finish",
        "Integrated anti-drainback valve for rapid cold-start lubrication",
        "Calibrated bypass valve maintains oil flow under high viscosity",
        "Precision-machined threaded mounting plate",
      ],
      specifications: {
        "Part Number": "FG-OF-001",
        "Filter Architecture": "Spin-On Canister",
        "Canister Material": "Coated Steel",
        "Gasket Type": "Nitrile Rubber Sealing Ring",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Standard petrol and light-diesel passenger vehicles. Confirm thread pitch and gasket diameter via our enquiry desk.",
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: "FG Premium Oil Filter",
      slug: "fg-premium-oil-filter",
      code: "FG-OF-002",
      categoryId: categoryMap["oil-filters"],
      image: "/images/product-oil-filter.jpg",
      shortDescription:
        "Synthetic-blend spin-on oil filter engineered for modern engines and extended synthetic oil service intervals.",
      detailedDescription:
        "Designed for modern high-output engines running full-synthetic or synthetic-blend lubricants, the FG Premium Oil Filter (FG-OF-002) delivers fine particle capture and high thermal stability under elevated operating temperatures.",
      features: [
        "Synthetic-blend media for fine particulate capture",
        "Silicone anti-drainback valve resists high-temperature hardening",
        "High burst-strength canister construction",
        "Stable flow characteristics across hot and cold starts",
      ],
      specifications: {
        "Part Number": "FG-OF-002",
        "Filter Architecture": "Spin-On Premium Canister",
        "Media Type": "Synthetic-Blend Micro-Pleat",
        "Valve System": "Silicone Anti-Drainback + Bypass",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Modern passenger cars and SUVs. Contact our team with your engine code or OEM reference for verified cross-matching.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "FG Heavy Duty Oil Filter",
      slug: "fg-heavy-duty-oil-filter",
      code: "FG-OF-003",
      categoryId: categoryMap["oil-filters"],
      image: "/images/product-oil-filter.jpg",
      shortDescription:
        "Reinforced heavy-duty oil filter built for commercial diesel engines, high oil pressures, and demanding fleet schedules.",
      detailedDescription:
        "Built for commercial trucks, vans, and heavy-duty engines, the FG Heavy Duty Oil Filter (FG-OF-003) uses thick-walled steel housing and high-capacity soot-handling media to protect bearings and turbochargers under continuous load.",
      features: [
        "Thick-walled steel shell for high-pressure durability",
        "High soot and contaminant holding capacity",
        "Heavy-duty baseplate and double-lock seam construction",
        "Engineered for commercial fleet reliability",
      ],
      specifications: {
        "Part Number": "FG-OF-003",
        "Filter Architecture": "Heavy-Duty Spin-On",
        "Duty Class": "Heavy Duty / Commercial",
        "Housing": "Reinforced Steel Canister",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Heavy-duty and commercial diesel applications. Verify thread specification and canister clearance before installation.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "FG Fuel Filter",
      slug: "fg-fuel-filter",
      code: "FG-FF-001",
      categoryId: categoryMap["fuel-filters"],
      image: "/images/product-fuel-filter.jpg",
      shortDescription:
        "Precision automotive fuel filter engineered to protect fuel injectors and pumps from rust, dirt, and fuel-line contaminants.",
      detailedDescription:
        "The FlowGuard FG Fuel Filter (FG-FF-001) provides reliable multi-stage filtration for modern fuel injection systems, trapping microscopic particulates before they reach sensitive fuel rails and injectors.",
      features: [
        "Fine-micron filtration media for injector protection",
        "Corrosion-resistant metallic housing",
        "Fuel-resistant O-ring seals included",
        "Supports consistent fuel pressure and clean combustion",
      ],
      specifications: {
        "Part Number": "FG-FF-001",
        "Filter Architecture": "Inline / Cartridge Fuel Filter",
        "Fuel Compatibility": "Petrol / Gasoline Systems",
        "Housing Material": "Anodized / Brushed Alloy",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Fuel-injected passenger vehicles. Confirm line fitting size or OEM cross-reference with FlowGuard sales.",
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: "FG Diesel Fuel Filter",
      slug: "fg-diesel-fuel-filter",
      code: "FG-FF-002",
      categoryId: categoryMap["fuel-filters"],
      image: "/images/product-fuel-filter.jpg",
      shortDescription:
        "High-efficiency diesel fuel filtration element designed for common-rail fuel systems and water/particulate separation.",
      detailedDescription:
        "Modern common-rail diesel systems operate at extreme injection pressures and demand clean, water-free fuel. The FG Diesel Fuel Filter (FG-FF-002) is built to trap fine particulates and help protect high-pressure pumps and injectors.",
      features: [
        "Designed for high-pressure diesel fuel systems",
        "Hydrophobic media aids water and sediment separation",
        "Precision O-ring seals prevent air ingress",
        "Durable housing built for commercial and passenger diesels",
      ],
      specifications: {
        "Part Number": "FG-FF-002",
        "Filter Architecture": "Diesel Cartridge / Spin-On Element",
        "Fuel Compatibility": "Diesel Systems",
        "Seal Kit": "Included Viton / Nitrile O-Rings",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Diesel passenger, 4x4, and light-commercial vehicles. Contact our desk with your vehicle chassis or part number for fitment.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "FG Cabin Air Filter",
      slug: "fg-cabin-air-filter",
      code: "FG-CF-001",
      categoryId: categoryMap["cabin-ac-filters"],
      image: "/images/product-cabin-filter.jpg",
      shortDescription:
        "Multi-layer cabin air filter that captures fine road dust, pollen, and airborne particulates entering the vehicle interior.",
      detailedDescription:
        "The FlowGuard FG Cabin Air Filter (FG-CF-001) helps maintain clean interior air quality for drivers and passengers while protecting the HVAC blower motor and evaporator core from dust buildup.",
      features: [
        "Multi-layer electrostatic particulate media",
        "Captures fine dust, sand, and pollen",
        "Rigid frame maintains shape for easy glovebox installation",
        "Supports strong HVAC airflow without straining the blower",
      ],
      specifications: {
        "Part Number": "FG-CF-001",
        "Filter Architecture": "Rigid Frame Cabin Panel",
        "Media Type": "Multi-Layer Synthetic Non-Woven",
        "Application": "Interior HVAC Intake",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Passenger vehicle HVAC systems. Provide vehicle make, model, and year to confirm exact tray dimensions.",
      isAvailable: true,
      isFeatured: true,
    },
    {
      name: "FG AC Filter",
      slug: "fg-ac-filter",
      code: "FG-CF-002",
      categoryId: categoryMap["cabin-ac-filters"],
      image: "/images/product-cabin-filter.jpg",
      shortDescription:
        "Activated-carbon automotive AC filter engineered for enhanced dust filtration and odor reduction in high-heat climates.",
      detailedDescription:
        "Formulated for hot, dusty driving conditions where air conditioning runs continuously, the FG AC Filter (FG-CF-002) combines particulate pleats with an activated-carbon layer to help reduce exhaust odors and keep cabin air fresh.",
      features: [
        "Activated-carbon layer helps reduce traffic fumes and odors",
        "High-density pleats trap fine desert dust and allergens",
        "Protects AC evaporator coils from clogging",
        "Drop-in replacement design for quick service",
      ],
      specifications: {
        "Part Number": "FG-CF-002",
        "Filter Architecture": "Activated-Carbon AC Panel",
        "Media Type": "Particulate + Activated Carbon Composite",
        "Application": "Vehicle Air Conditioning System",
        "Packaging Unit": "1 PCS",
      },
      compatibility:
        "Automotive AC systems. Contact FlowGuard Filters with your existing AC filter part number for verification.",
      isAvailable: true,
      isFeatured: false,
    },
  ];

  for (const prod of PRODUCTS) {
    await prisma.product.upsert({
      where: { code: prod.code },
      update: prod,
      create: prod,
    });
  }

  console.log("Seeded 4 categories and 10 FlowGuard products.");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
