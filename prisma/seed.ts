import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { EXCEL_CATALOGUE_ROWS, type ExcelCatalogueRow } from "./excel-catalogue";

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
  {
    name: "Inline Water Filter Cartridges",
    slug: "inline-water-filter-cartridges",
    description:
      "Sediment, CTO carbon block, GAC, string-wound, pleated, and inline RO water filter cartridges for residential and commercial filtration.",
    image: "/images/water-filters/wf-t33-inline.jpg",
  },
  {
    name: "Coolant Filters",
    slug: "coolant-filters",
    description:
      "Heavy-duty spin-on coolant filtration cartridges engineered to protect cooling systems and prevent scale and corrosion.",
    image: "/images/product-coolant-filter.jpg",
  },
];

function slugifyCode(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function buildExcelProduct(
  row: ExcelCatalogueRow,
  categoryMap: Record<string, string>
) {
  const code = row.code.trim().toUpperCase();
  const oemText = row.oems.join(" / ");

  let categorySlug = "oil-filters";
  let filterType = "Engine Oil Filter";
  let image = "/images/product-oil-filter.jpg";

  if (code.startsWith("FGFS")) {
    categorySlug = "fuel-filters";
    filterType = "Fuel Water Separator";
    image = "/images/product-fuel-filter.jpg";
  } else if (code.startsWith("FGF")) {
    categorySlug = "fuel-filters";
    filterType = "Fuel Filter";
    image = "/images/product-fuel-filter.jpg";
  } else if (code.startsWith("FGAD")) {
    categorySlug = "air-filters";
    filterType = "Air Dryer Cartridge";
    image = "/images/product-air-filter.jpg";
  } else if (code.startsWith("FGA")) {
    categorySlug = "air-filters";
    filterType = "Air Filter";
    image = "/images/product-air-filter.jpg";
  } else if (code.startsWith("FGW")) {
    categorySlug = "coolant-filters";
    filterType = "Coolant Filter";
    image = "/images/product-coolant-filter.jpg";
  }

  return {
    name: `FlowGuard ${filterType} ${code}`,
    slug: slugifyCode(`${code}-${filterType}`),
    code,
    categoryId: categoryMap[categorySlug],
    image,
    shortDescription: `${filterType} (${code}) — Cross-reference for Fleetguard ${row.fleetguard} and OEM ${oemText}.`,
    detailedDescription: `FlowGuard ${filterType} (${code}) engineered as a direct-fit heavy-duty replacement for Fleetguard ${row.fleetguard} and OEM part number(s) ${oemText}. Built for reliable contaminant retention and sustained commercial fleet performance.`,
    features: [
      `Direct cross-reference for Fleetguard ${row.fleetguard}`,
      `OEM equivalent: ${oemText}`,
      "High-efficiency filtration media for commercial & heavy-duty fleets",
      "Precision sealing gasket for leak-free installation",
    ],
    specifications: {
      "FlowGuard No.": code,
      "Fleetguard Ref.": row.fleetguard,
      "OEM No.": oemText,
      "Filter Type": filterType,
      "Packaging Unit": "1 PCS",
    },
    compatibility: `Direct replacement for Fleetguard ${row.fleetguard} and OEM ${oemText}.`,
    isAvailable: true,
    isFeatured: false,
  };
}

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
    // Inline Water Filter Cartridges (25 SKUs)
    {
      name: "T33 Inline Water Filter Cartridge",
      slug: "fg-wf-001-t33-inline-water-filter-cartridge",
      code: "FG-WF-001",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-t33-inline.jpg",
      shortDescription:
        "Compact T33 inline post-carbon water filter cartridge engineered for RO systems, water dispensers, and under-sink purifiers.",
      detailedDescription:
        "The FlowGuard T33 Inline Water Filter Cartridge (FG-WF-001) uses high-grade coconut-shell granular activated carbon to polish taste, reduce chlorine, and remove residual odors in drinking water systems.",
      features: [
        "High-iodine coconut-shell activated carbon media",
        "Improves drinking water taste and reduces chlorine odor",
        "Leak-proof ultrasonically welded inline housing",
        "Compatible with standard 1/4-inch RO and dispenser tubing",
      ],
      specifications: {
        "Part Number": "FG-WF-001",
        "Model Type": "T33 Inline Cartridge",
        "Filter Media": "Granular Activated Carbon",
        "Application": "RO Systems & Water Coolers",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard reverse osmosis (RO) systems, water dispensers, and refrigerator lines.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "PP Big Blue Filter Cartridge",
      slug: "fg-wf-002-pp-big-blue-filter-cartridge",
      code: "FG-WF-002",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-pp-sediment.jpg",
      shortDescription:
        "High-flow Big Blue melt-blown polypropylene sediment cartridge for heavy-duty whole-house and commercial pre-filtration.",
      detailedDescription:
        "Engineered for high-capacity sediment removal, the FG-WF-002 PP Big Blue Filter Cartridge captures sand, silt, rust, and suspended particles across a graded-density polypropylene matrix.",
      features: [
        "Graded-density melt-blown polypropylene construction",
        "High dirt-holding capacity with low pressure drop",
        "100% pure polypropylene — no binders or surfactants",
        "Fits standard Big Blue 4.5-inch diameter housings",
      ],
      specifications: {
        "Part Number": "FG-WF-002",
        "Housing Standard": "Big Blue (4.5\" OD)",
        "Filter Media": "Melt-Blown Polypropylene (PP)",
        "Application": "Whole-House & Commercial Pre-Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard Big Blue 4.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "PP Big Blue Filter Cartridge",
      slug: "fg-wf-003-pp-big-blue-filter-cartridge",
      code: "FG-WF-003",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-pp-sediment.jpg",
      shortDescription:
        "Heavy-duty Big Blue spun polypropylene sediment cartridge designed for high-volume residential and industrial water lines.",
      detailedDescription:
        "The FlowGuard FG-WF-003 PP Big Blue Filter Cartridge delivers multi-layer depth filtration to protect downstream pumps, membranes, and plumbing fixtures from fine sediment buildup.",
      features: [
        "Multi-layer depth filtration for extended service life",
        "Chemical-resistant pure polypropylene media",
        "Consistent flow rate under high-demand operation",
        "Fits standard Big Blue 4.5-inch housings",
      ],
      specifications: {
        "Part Number": "FG-WF-003",
        "Housing Standard": "Big Blue (4.5\" OD)",
        "Filter Media": "Spun Polypropylene (PP)",
        "Application": "Mainline & Commercial Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard Big Blue 4.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "10-inch PP Filter Cartridge",
      slug: "fg-wf-004-10-inch-pp-filter-cartridge",
      code: "FG-WF-004",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-pp-sediment.jpg",
      shortDescription:
        "Standard 10-inch spun polypropylene sediment filter cartridge for first-stage RO and under-sink filtration.",
      detailedDescription:
        "The FG-WF-004 10-inch PP Filter Cartridge provides reliable first-stage mechanical filtration, trapping rust, sand, dirt, and coarse particulates before carbon and membrane stages.",
      features: [
        "Standard 10-inch × 2.5-inch universal fit",
        "Thermally bonded polypropylene fibers prevent media migration",
        "Protects carbon blocks and RO membranes from fouling",
        "Ideal for domestic and light commercial purifiers",
      ],
      specifications: {
        "Part Number": "FG-WF-004",
        "Length": "10 inch",
        "Filter Media": "Spun Polypropylene (PP)",
        "Application": "Stage-1 Sediment Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "All standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "10-inch PP Filter Cartridge",
      slug: "fg-wf-005-10-inch-pp-filter-cartridge",
      code: "FG-WF-005",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-pp-sediment.jpg",
      shortDescription:
        "10-inch fine-grade polypropylene sediment cartridge engineered for suspended solids removal in drinking water systems.",
      detailedDescription:
        "Built for consistent sediment capture, the FG-WF-005 10-inch PP Filter Cartridge uses high-purity polypropylene microfibers to trap fine particulate matter while maintaining steady water pressure.",
      features: [
        "High-purity melt-blown PP microfiber structure",
        "Low initial pressure drop for steady flow",
        "Fits standard 10-inch under-sink and RO housings",
        "Reliable protection against sand, silt, and scale",
      ],
      specifications: {
        "Part Number": "FG-WF-005",
        "Length": "10 inch",
        "Filter Media": "Spun Polypropylene (PP)",
        "Application": "Under-Sink & RO Pre-Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "20-inch PP Filter Cartridge",
      slug: "fg-wf-006-20-inch-pp-filter-cartridge",
      code: "FG-WF-006",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-pp-sediment.jpg",
      shortDescription:
        "Extended 20-inch polypropylene sediment filter cartridge for high-capacity commercial RO and building water supply lines.",
      detailedDescription:
        "The FlowGuard FG-WF-006 20-inch PP Filter Cartridge doubles filtration surface area compared to 10-inch elements, offering longer replacement intervals for commercial kitchens, villas, and RO plants.",
      features: [
        "Extended 20-inch length for high sediment capacity",
        "Graded pore density maximizes cartridge lifespan",
        "Zero-binder pure polypropylene construction",
        "Suitable for commercial RO skids and booster systems",
      ],
      specifications: {
        "Part Number": "FG-WF-006",
        "Length": "20 inch",
        "Filter Media": "Spun Polypropylene (PP)",
        "Application": "Commercial RO & High-Flow Lines",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 20-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "CTO Big Blue Carbon Block Filter Cartridge",
      slug: "fg-wf-007-cto-big-blue-carbon-block-filter-cartridge",
      code: "FG-WF-007",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-cto-carbon.jpg",
      shortDescription:
        "High-capacity CTO Big Blue extruded carbon block cartridge for chlorine, taste, odor, and VOC reduction.",
      detailedDescription:
        "The FG-WF-007 CTO Big Blue Carbon Block Filter Cartridge combines fine sediment filtration with high-adsorption extruded activated carbon, wrapped in a protective outer mesh for whole-building water treatment.",
      features: [
        "High-density extruded activated carbon block",
        "Effective chlorine, taste, odor, and organic reduction",
        "Outer protective mesh prevents carbon fines release",
        "Fits standard Big Blue 4.5-inch housings",
      ],
      specifications: {
        "Part Number": "FG-WF-007",
        "Housing Standard": "Big Blue (4.5\" OD)",
        "Filter Media": "Extruded CTO Carbon Block",
        "Application": "Whole-House Chlorine & Odor Removal",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard Big Blue 4.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "CTO Big Blue Carbon Block Filter Cartridge",
      slug: "fg-wf-008-cto-big-blue-carbon-block-filter-cartridge",
      code: "FG-WF-008",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-cto-carbon.jpg",
      shortDescription:
        "20-inch Big Blue CTO activated carbon block cartridge for high-flow commercial and villa mainline purification.",
      detailedDescription:
        "Designed for demanding high-flow installations, the FG-WF-008 CTO Big Blue Carbon Block Filter Cartridge delivers sustained chlorine and chemical reduction without restricting mainline water pressure.",
      features: [
        "Extended Big Blue carbon block for high flow rates",
        "Uniform pore structure prevents channeling",
        "Molded end-cap gaskets ensure bypass-free sealing",
        "Ideal for villas, restaurants, and commercial plants",
      ],
      specifications: {
        "Part Number": "FG-WF-008",
        "Housing Standard": "Big Blue (4.5\" OD)",
        "Filter Media": "Extruded CTO Carbon Block",
        "Application": "High-Flow Commercial Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard Big Blue 20-inch × 4.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "10-inch CTO Carbon Block Filter Cartridge",
      slug: "fg-wf-009-10-inch-cto-carbon-block-filter-cartridge",
      code: "FG-WF-009",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-cto-carbon.jpg",
      shortDescription:
        "Standard 10-inch CTO extruded carbon block cartridge for drinking water chlorine, odor, and chemical reduction.",
      detailedDescription:
        "The FlowGuard FG-WF-009 10-inch CTO Carbon Block Filter Cartridge protects RO membranes from chlorine damage while improving water clarity, taste, and odor in domestic and office purifiers.",
      features: [
        "Standard 10-inch × 2.5-inch universal cartridge size",
        "High chlorine adsorption capacity",
        "Outer netting wrap increases mechanical durability",
        "Essential pre-membrane protection for RO systems",
      ],
      specifications: {
        "Part Number": "FG-WF-009",
        "Length": "10 inch",
        "Filter Media": "Extruded CTO Carbon Block",
        "Application": "RO Pre-Carbon & Under-Sink Systems",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "20-inch CTO Carbon Block Filter Cartridge",
      slug: "fg-wf-010-20-inch-cto-carbon-block-filter-cartridge",
      code: "FG-WF-010",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-cto-carbon.jpg",
      shortDescription:
        "20-inch CTO carbon block filter cartridge providing extended chlorine and organic contaminant removal for commercial systems.",
      detailedDescription:
        "The FG-WF-010 20-inch CTO Carbon Block Filter Cartridge offers twice the carbon contact time of standard 10-inch blocks, making it ideal for commercial beverage, ice-maker, and RO feed lines.",
      features: [
        "Extended 20-inch carbon block for longer contact time",
        "High dirt-holding capacity and chlorine reduction",
        "Durable outer mesh and compression gaskets",
        "Fits standard 20-inch slim housings",
      ],
      specifications: {
        "Part Number": "FG-WF-010",
        "Length": "20 inch",
        "Filter Media": "Extruded CTO Carbon Block",
        "Application": "Commercial RO & Beverage Lines",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 20-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "10-inch String Wound Filter Cartridge",
      slug: "fg-wf-011-10-inch-string-wound-filter-cartridge",
      code: "FG-WF-011",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-string-wound.jpg",
      shortDescription:
        "10-inch precision string-wound polypropylene sediment cartridge for high-turbidity water supplies.",
      detailedDescription:
        "The FG-WF-011 10-inch String Wound Filter Cartridge features tightly wound polypropylene yarn around a rigid core, delivering superior depth filtration for water with heavy sand, silt, or rust.",
      features: [
        "Precision diamond-pattern wound polypropylene yarn",
        "High sediment holding capacity in turbid water",
        "Rigid inner core resists high differential pressure",
        "Fits standard 10-inch filter housings",
      ],
      specifications: {
        "Part Number": "FG-WF-011",
        "Length": "10 inch",
        "Filter Media": "String-Wound Polypropylene",
        "Application": "High-Turbidity Sediment Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "10-inch String Wound Filter Cartridge",
      slug: "fg-wf-012-10-inch-string-wound-filter-cartridge",
      code: "FG-WF-012",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-string-wound.jpg",
      shortDescription:
        "10-inch wound sediment filter cartridge engineered for consistent particle retention and extended service life.",
      detailedDescription:
        "Constructed with continuous polypropylene cord, the FG-WF-012 10-inch String Wound Filter Cartridge captures coarse and fine suspended solids while maintaining dependable flow.",
      features: [
        "Continuous wound yarn prevents media channeling",
        "Strong chemical and temperature compatibility",
        "Ideal for borewell, tank, and municipal pre-filtration",
        "Standard 10-inch × 2.5-inch format",
      ],
      specifications: {
        "Part Number": "FG-WF-012",
        "Length": "10 inch",
        "Filter Media": "String-Wound Polypropylene",
        "Application": "Pre-Filtration & Industrial Water",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "10-inch String Wound Filter Cartridge",
      slug: "fg-wf-013-10-inch-string-wound-filter-cartridge",
      code: "FG-WF-013",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-string-wound.jpg",
      shortDescription:
        "Heavy-duty 10-inch string-wound cartridge for industrial, commercial, and residential sediment control.",
      detailedDescription:
        "The FlowGuard FG-WF-013 10-inch String Wound Filter Cartridge provides graded depth filtration from outer coarse layers to inner fine layers, maximizing dirt retention before replacement.",
      features: [
        "True depth filtration from outer to inner core",
        "Low pressure loss across operating life",
        "Rigid perforated polypropylene center core",
        "Universal 10-inch housing compatibility",
      ],
      specifications: {
        "Part Number": "FG-WF-013",
        "Length": "10 inch",
        "Filter Media": "String-Wound Polypropylene",
        "Application": "Commercial & Residential Sediment",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "Granular Activated Carbon (GAC) Filter Cartridge",
      slug: "fg-wf-014-granular-activated-carbon-filter-cartridge",
      code: "FG-WF-014",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-gac-udf.jpg",
      shortDescription:
        "Granular Activated Carbon (GAC) cartridge engineered for chlorine, taste, odor, and organic chemical adsorption.",
      detailedDescription:
        "The FG-WF-014 Granular Activated Carbon (GAC) Filter Cartridge uses high-surface-area activated carbon granules inside an axial-flow canister to maximize water-to-carbon contact.",
      features: [
        "High-adsorption granular activated carbon bed",
        "Axial-flow design maximizes contact time",
        "Internal post-filter pad prevents carbon dust carryover",
        "Improves taste and removes chlorine and odors",
      ],
      specifications: {
        "Part Number": "FG-WF-014",
        "Filter Type": "GAC / UDF Canister",
        "Filter Media": "Granular Activated Carbon",
        "Application": "RO Stage-2 & Taste/Odor Polishing",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "Granular Activated Carbon (GAC) Filter Cartridge",
      slug: "fg-wf-015-granular-activated-carbon-filter-cartridge",
      code: "FG-WF-015",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-gac-udf.jpg",
      shortDescription:
        "High-purity GAC water filter cartridge for under-sink purifiers and multi-stage reverse osmosis systems.",
      detailedDescription:
        "Designed for reliable chemical and odor reduction, the FG-WF-015 GAC Filter Cartridge effectively removes free chlorine, volatile organics, and unpleasant tastes from drinking water.",
      features: [
        "High-grade activated carbon media",
        "Top compression gasket prevents water bypass",
        "Low pressure drop for residential RO units",
        "Standard 10-inch housing compatibility",
      ],
      specifications: {
        "Part Number": "FG-WF-015",
        "Filter Type": "GAC / UDF Canister",
        "Filter Media": "Granular Activated Carbon",
        "Application": "Drinking Water & RO Systems",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "UDF Big Blue Granular Activated Carbon Filter Cartridge",
      slug: "fg-wf-016-udf-big-blue-gac-filter-cartridge",
      code: "FG-WF-016",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-gac-udf.jpg",
      shortDescription:
        "Big Blue UDF granular activated carbon cartridge for high-flow whole-house chlorine and odor treatment.",
      detailedDescription:
        "The FG-WF-016 UDF Big Blue Granular Activated Carbon Filter Cartridge combines large-volume carbon capacity with minimal flow restriction, ideal for whole-home and commercial point-of-entry systems.",
      features: [
        "Large-capacity Big Blue 4.5-inch carbon canister",
        "High flow rate with minimal pressure drop",
        "Built-in sediment pads retain carbon fines",
        "Reduces chlorine, taste, odor, and organics",
      ],
      specifications: {
        "Part Number": "FG-WF-016",
        "Housing Standard": "Big Blue (4.5\" OD)",
        "Filter Media": "Granular Activated Carbon (UDF)",
        "Application": "Point-of-Entry & Whole-House",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard Big Blue 4.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "UDF Big Blue Granular Activated Carbon Filter Cartridge",
      slug: "fg-wf-017-udf-big-blue-gac-filter-cartridge",
      code: "FG-WF-017",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-gac-udf.jpg",
      shortDescription:
        "Heavy-duty Big Blue UDF granular activated carbon cartridge for commercial and villa mainline water treatment.",
      detailedDescription:
        "Engineered for high-throughput water lines, the FG-WF-017 UDF Big Blue Granular Activated Carbon Filter Cartridge delivers long-lasting chemical adsorption and clean, odor-free water across all outlets.",
      features: [
        "High-volume activated carbon bed for extended life",
        "Durable Big Blue canister with blue end caps",
        "Consistent chlorine and VOC reduction",
        "Fits standard Big Blue 4.5-inch housings",
      ],
      specifications: {
        "Part Number": "FG-WF-017",
        "Housing Standard": "Big Blue (4.5\" OD)",
        "Filter Media": "Granular Activated Carbon (UDF)",
        "Application": "Commercial & Villa Mainline",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard Big Blue 4.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "3-Piece Water Filter Cartridge Set",
      slug: "fg-wf-018-set-3-piece-water-filter-cartridge-set",
      code: "FG-WF-018 SET",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-3pc-set.jpg",
      shortDescription:
        "Complete 3-stage replacement filter cartridge set (PP Sediment + GAC + CTO) for 10-inch RO and under-sink systems.",
      detailedDescription:
        "The FlowGuard FG-WF-018 SET provides a complete 3-stage pre-filtration pack including spun PP sediment, granular activated carbon (GAC), and extruded CTO carbon block cartridges for convenient scheduled maintenance.",
      features: [
        "Complete 3-stage pre-filtration kit (PP + GAC + CTO)",
        "Covers sediment, chlorine, odor, and chemical reduction",
        "Universal 10-inch × 2.5-inch cartridge sizing",
        "Convenient boxed set for routine RO servicing",
      ],
      specifications: {
        "Part Number": "FG-WF-018 SET",
        "Set Contents": "PP + GAC + CTO (3 Cartridges)",
        "Length": "10 inch Standard",
        "Application": "3-Stage & 5-Stage RO Systems",
        "Packaging Unit": "1 SET (3 PCS)",
      },
      compatibility: "Standard 10-inch 3-stage and 5-stage RO water purifiers.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "3-Piece Water Filter Cartridge Set",
      slug: "fg-wf-019-set-3-piece-water-filter-cartridge-set",
      code: "FG-WF-019 SET",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-3pc-set.jpg",
      shortDescription:
        "3-piece replacement water filter cartridge pack engineered for domestic and commercial multi-stage water purifiers.",
      detailedDescription:
        "The FG-WF-019 SET bundles three matched 10-inch filtration stages to restore water clarity, protect RO membranes, and deliver fresh-tasting drinking water.",
      features: [
        "Matched 3-cartridge replacement pack",
        "Removes rust, sand, chlorine, and organic odors",
        "Standard 10-inch × 2.5-inch universal fit",
        "Ready-to-install boxed retail/wholesale pack",
      ],
      specifications: {
        "Part Number": "FG-WF-019 SET",
        "Set Contents": "3-Stage Replacement Pack",
        "Length": "10 inch Standard",
        "Application": "Under-Sink & RO Purifiers",
        "Packaging Unit": "1 SET (3 PCS)",
      },
      compatibility: "Standard 10-inch multi-stage water filtration systems.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "Transparent Mixed Filter Media Cartridge",
      slug: "fg-wf-020-transparent-mixed-filter-media",
      code: "FG-WF-020",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-mixed-media.jpg",
      shortDescription:
        "Multi-layer transparent filter cartridge combining ceramic balls, activated carbon, and ion-exchange resin media.",
      detailedDescription:
        "The FlowGuard FG-WF-020 Transparent Mixed Filter Media Cartridge integrates multiple specialized filtration media in a clear housing for simultaneous dechlorination, softening, and mineral conditioning.",
      features: [
        "Clear housing allows visual media inspection",
        "Multi-layer ceramic, activated carbon, and resin media",
        "Supports water softening and taste improvement",
        "Fits standard 10-inch filter housings",
      ],
      specifications: {
        "Part Number": "FG-WF-020",
        "Housing Body": "Transparent Canister",
        "Filter Media": "Mixed Ceramic / Carbon / Resin",
        "Application": "Multi-Stage Water Conditioning",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "Transparent Mixed Filter Media Cartridge",
      slug: "fg-wf-021-transparent-mixed-filter-media",
      code: "FG-WF-021",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-mixed-media.jpg",
      shortDescription:
        "Transparent multi-media water conditioning cartridge designed for scale reduction and multi-contaminant polishing.",
      detailedDescription:
        "Built with layered mineral, carbon, and resin beds inside a clear canister, the FG-WF-021 Transparent Mixed Filter Media Cartridge provides balanced water conditioning for residential and office purifiers.",
      features: [
        "Layered multi-media bed for broad contaminant reduction",
        "Transparent body for easy condition monitoring",
        "Durable blue end caps with sealing gaskets",
        "Standard 10-inch housing compatibility",
      ],
      specifications: {
        "Part Number": "FG-WF-021",
        "Housing Body": "Transparent Canister",
        "Filter Media": "Mixed Conditioning Media",
        "Application": "RO & Drinking Water Conditioning",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch × 2.5-inch filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "Pleated Filter Cartridge",
      slug: "fg-wf-022-pleated-filter-cartridge",
      code: "FG-WF-022",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-pleated.jpg",
      shortDescription:
        "Washable pleated sediment filter cartridge offering high surface area and low pressure drop for clean water flow.",
      detailedDescription:
        "The FlowGuard FG-WF-022 Pleated Filter Cartridge uses deeply pleated synthetic media to maximize surface area, allowing higher flow rates and easy rinsing for extended service life.",
      features: [
        "High-surface-area pleated synthetic media",
        "Washable and reusable for reduced operating cost",
        "Low pressure drop even at high flow rates",
        "Resistant to bacterial and chemical attack",
      ],
      specifications: {
        "Part Number": "FG-WF-022",
        "Filter Type": "Pleated Sediment Element",
        "Filter Media": "Pleated Polyester / Polypropylene",
        "Application": "High-Flow Sediment Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard 10-inch / 20-inch sediment filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "Pleated Filter Cartridge",
      slug: "fg-wf-023-pleated-filter-cartridge",
      code: "FG-WF-023",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-pleated.jpg",
      shortDescription:
        "High-flow pleated sediment cartridge engineered for residential mainline and commercial pre-filtration.",
      detailedDescription:
        "The FG-WF-023 Pleated Filter Cartridge captures fine sediment across an expanded pleated surface, delivering steady water pressure and dependable downstream equipment protection.",
      features: [
        "Expanded pleat geometry for higher dirt capacity",
        "Durable molded end caps prevent bypass",
        "Reusable pleated media for cost-effective maintenance",
        "Suitable for residential and commercial water lines",
      ],
      specifications: {
        "Part Number": "FG-WF-023",
        "Filter Type": "Pleated Sediment Element",
        "Filter Media": "Pleated Synthetic Media",
        "Application": "Mainline & Commercial Pre-Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard sediment filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "Pleated Filter Cartridge",
      slug: "fg-wf-024-pleated-filter-cartridge",
      code: "FG-WF-024",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-pleated.jpg",
      shortDescription:
        "Heavy-duty pleated water filter cartridge designed for high-capacity industrial and commercial sediment control.",
      detailedDescription:
        "Constructed for demanding filtration loops, the FG-WF-024 Pleated Filter Cartridge combines rigid structural support with deep-pleated media for consistent particulate removal.",
      features: [
        "Heavy-duty pleated construction for high flow",
        "Reinforced center core resists collapse",
        "Low pressure drop across extended service cycles",
        "Ideal for commercial RO pre-treatment",
      ],
      specifications: {
        "Part Number": "FG-WF-024",
        "Filter Type": "Pleated Sediment Element",
        "Filter Media": "Pleated Synthetic Media",
        "Application": "Commercial & Industrial Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Commercial and industrial cartridge filter housings.",
      isAvailable: true,
      isFeatured: false,
    },
    {
      name: "Pleated Filter Cartridge",
      slug: "fg-wf-025-pleated-filter-cartridge",
      code: "FG-WF-025",
      categoryId: categoryMap["inline-water-filter-cartridges"],
      image: "/images/water-filters/wf-pleated.jpg",
      shortDescription:
        "High-capacity pleated sediment cartridge providing reliable particle capture and long intervals between cleanings.",
      detailedDescription:
        "The FlowGuard FG-WF-025 Pleated Filter Cartridge delivers high-efficiency sediment retention with minimal flow restriction, protecting pumps, valves, and RO membranes.",
      features: [
        "Uniform pleat spacing maximizes usable media area",
        "Washable surface extends cartridge lifespan",
        "Molded end seals prevent unfiltered bypass",
        "Built for commercial and residential water systems",
      ],
      specifications: {
        "Part Number": "FG-WF-025",
        "Filter Type": "Pleated Sediment Element",
        "Filter Media": "Pleated Synthetic Media",
        "Application": "Water Treatment & Pre-Filtration",
        "Packaging Unit": "1 PCS",
      },
      compatibility: "Standard commercial and residential cartridge housings.",
      isAvailable: true,
      isFeatured: false,
    },
  ];

  const excelProducts = EXCEL_CATALOGUE_ROWS.map((row) =>
    buildExcelProduct(row, categoryMap)
  );
  const allProducts = [...PRODUCTS, ...excelProducts];

  for (const prod of allProducts) {
    await prisma.product.upsert({
      where: { code: prod.code },
      update: prod,
      create: prod,
    });
  }

  console.log(
    `Seeded ${CATEGORIES.length} categories and ${allProducts.length} FlowGuard products.`
  );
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
