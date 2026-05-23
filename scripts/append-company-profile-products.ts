import { access, copyFile, readFile, writeFile } from "node:fs/promises";
import { constants as fsConstants } from "node:fs";
import path from "node:path";

import slugify from "slugify";

type SeedCatalogProduct = {
  name: string;
  slug: string;
  category: string;
  description: string;
  details: {
    origin?: string;
    productType?: string;
    packaging?: string;
    storage?: string;
    shelfLife?: string;
    brandName?: string;
    content?: string;
    grade?: string;
    ingredients?: string;
    instructionForUse?: string;
    manufacturer?: string;
    maxMoisturePercent?: string;
    modelNumber?: string;
    sizeCm?: string;
    size?: string;
    type?: string;
    style?: string;
    processingType?: string;
    package?: string;
    specification?: string;
    storageType?: string;
    weightKg?: string;
    productName?: string;
    quality?: string;
    moq?: string;
    deliveryTime?: string;
    sellingUnits?: string;
    form?: string;
    feature?: string;
    material?: string;
    application?: string;
    applicationSecondary?: string;
    packagingDetails?: string;
    supplyAbility?: string;
    moisture?: string;
    washing?: string;
    certification?: string;
    color?: string;
    shape?: string;
    taste?: string;
    primaryIngredient?: string;
    certification1?: string;
    certification2?: string;
    packageSizePerBatch?: string;
    grossWeightPerBatch?: string;
    sample?: string;
    cultivationType?: string;
    portOfDispatch?: string;
  };
  keyBenefits: string[];
  images: string[];
  source: "company-profile-pdf";
};

type ExistingCatalogProduct = Record<string, unknown> & {
  name?: string;
  slug?: string;
};

const PRODUCTS_PATH = path.resolve(process.cwd(), "src/constants/products.json");

const NAME_NORMALIZATION_MAP: Record<string, string> = {
  charcoul: "Coconut Charcoal",
  "fresh shrims": "Fresh Shrimp",
  "banana leaves": "Frozen Banana Leaves",
  "fillet frozen tuna": "Fillet Frozen Tuna",
  "fresh cabbages vegetables": "Fresh Cabbage",
};

const newCatalogProducts: SeedCatalogProduct[] = [
  {
    name: "Coconut Charcoal",
    slug: "coconut-charcoal",
    category: "Agro Products",
    description:
      "High-quality coconut charcoal suitable for export, retail, and industrial use.",
    details: {
      origin: "Indonesia",
      productType: "Coconut-based charcoal",
      packaging: "Based on buyer requirement",
      storage: "Store in a dry place",
    },
    keyBenefits: [
      "Made from coconut shell material",
      "Suitable for export markets",
      "Good for retail and bulk supply",
      "Indonesia-origin agro product",
    ],
    images: ["/images/products/coconut-charcoal.jpg"],
    source: "company-profile-pdf",
  },
  {
    name: "Fried Shallots",
    slug: "fried-shallots",
    category: "Food Ingredients",
    description:
      "Crispy fried shallots made from selected shallots, suitable as a food topping, seasoning, or packaged retail product.",
    details: {
      origin: "Indonesia",
      productType: "Processed food ingredient",
      packaging: "Based on buyer requirement",
      storage: "Store in a cool and dry place",
    },
    keyBenefits: [
      "Crispy texture",
      "Suitable for food seasoning and toppings",
      "Export-ready Indonesian product",
      "Can be supplied for retail or bulk orders",
    ],
    images: ["/images/products/fried-shallots.jpg"],
    source: "company-profile-pdf",
  },
  {
    name: "Frozen Banana Leaves",
    slug: "frozen-banana-leaves",
    category: "Agricultural Products",
    description:
      "Selected banana leaves prepared for food wrapping, culinary use, and export distribution.",
    details: {
      origin: "Indonesia",
      productType: "Frozen agricultural leaf product",
      packaging: "Packed and frozen based on buyer requirement",
      storage: "Keep frozen",
    },
    keyBenefits: [
      "Suitable for traditional food wrapping",
      "Prepared for export distribution",
      "Clean and selected leaves",
      "Useful for culinary and food service needs",
    ],
    images: ["/images/products/frozen-banana-leaves.jpg"],
    source: "company-profile-pdf",
  },
  {
    name: "Fillet Frozen Tuna",
    slug: "fillet-frozen-tuna",
    category: "Seafood",
    description:
      "Frozen tuna fish fillet with best grade quality, suitable for food use and supplied in stable frozen condition for seafood distribution.",
    details: {
      origin: "Indonesia",
      brandName: "Tuna Fish",
      content: "Tuna Fish",
      grade: "Best grade",
      ingredients: "Tuna Fish",
      instructionForUse: "food",
      manufacturer: "company",
      maxMoisturePercent: "3",
      modelNumber: "0656789678",
      shelfLife: "1 year",
      sizeCm: "3",
      specification: "food",
      storageType: "frozen",
      weightKg: "5",
      storage: "frozen",
    },
    keyBenefits: [
      "Best grade frozen tuna fish fillet",
      "Suitable for food applications",
      "Stable frozen storage type",
      "1 year shelf life",
      "Controlled moisture level (max 3%)",
    ],
    images: ["/images/products/fillet-frozen-tuna.jpg"],
    source: "company-profile-pdf",
  },
  {
    name: "Fresh Cabbage",
    slug: "fresh-cabbage",
    category: "Vegetables",
    description:
      "Fresh organic cabbage for vegetable supply with single-item selling units and weekly bulk availability.",
    details: {
      origin: "Indonesia",
      cultivationType: "Organic",
      type: "Cabbage",
      style: "Fresh",
      productType: "Cruciferous Vegetables",
      brandName: "Fresh Cabbage",
      modelNumber: "1",
      packagingDetails: "As per buyer demand",
      portOfDispatch: "Indonesia",
      sellingUnits: "Single item",
      supplyAbility: "100 tons per Week",
      packaging: "As per buyer demand",
    },
    keyBenefits: [
      "Organic cultivation type",
      "Fresh cruciferous vegetable category",
      "Single-item selling unit available",
      "Supply ability up to 100 tons per week",
    ],
    images: ["/images/products/fresh-cabbage.jpg"],
    source: "company-profile-pdf",
  },
  {
    name: "Fresh Shrimp",
    slug: "fresh-shrimp",
    category: "Seafood",
    description:
      "Frozen headless shrimp product supplied in bulk with export-oriented storage and large monthly supply capacity.",
    details: {
      origin: "Indonesia",
      type: "Shrimp",
      style: "FROZEN",
      processingType: "Headless",
      packaging: "Bulk",
      package: "Customer's Specific",
      size: "31/40",
      weightKg: "10",
      shelfLife: "12 Months (1 year)",
      specification: "food",
      storage: "Under -18 Degrees",
      packagingDetails: "As customer's requirement",
      supplyAbility: "6000 metric tons per Month",
    },
    keyBenefits: [
      "Frozen headless shrimp type",
      "Bulk packaging with customer-specific package options",
      "Cold-chain storage under -18 Degrees",
      "12 months shelf life (1 year)",
      "Supply ability up to 6000 metric tons per month",
    ],
    images: ["/images/products/fresh-shrimp.jpg"],
    source: "company-profile-pdf",
  },
  {
    name: "Betel / Sirih Leaf",
    slug: "betel-sirih-leaf",
    category: "Agricultural Leaves",
    description:
      "Fresh green betel leaf with hand-selected export quality, suitable for fresh distribution and export supply.",
    details: {
      origin: "Indonesia",
      productName: "Fresh Green Betel Leaf",
      quality: "Hand Selected Export Quality",
      size: "8 to 12 cm Size",
      moq: "50 Kgs",
      deliveryTime: "5-7 days",
      sellingUnits: "Single item",
      productType: "Fresh leaf product",
      packaging: "Based on buyer requirement",
      storage: "Store in suitable fresh produce condition",
    },
    keyBenefits: [
      "Hand-selected export quality leaves",
      "Fresh green betel leaf product",
      "Size range 8 to 12 cm",
      "MOQ 50 Kgs with 5-7 days delivery time",
      "Single-item selling unit support",
    ],
    images: ["/images/products/betel-sirih-leaf.jpg"],
    source: "company-profile-pdf",
  },
  {
    name: "Turmeric",
    slug: "turmeric",
    category: "Spices",
    description:
      "Premium-grade turmeric spice with natural flavor, long shelf life, and room-temperature storage.",
    details: {
      origin: "Shandong Province",
      productType: "Spice product",
      packaging: "Customers' Requirements",
      shelfLife: "two years",
      specification: "1kg",
      storageType: "Room temperature",
      weightKg: "1",
      grade: "Premium Grade",
      color: "Yellow Colour",
      quality: "High Quality",
      taste: "Natural Flavor",
      sample: "Available",
      moisture: "None",
      storage: "Room temperature",
    },
    keyBenefits: [
      "Premium grade with natural flavor profile",
      "Two-year shelf life for stable supply",
      "Room-temperature storage handling",
      "Sample available for qualification",
    ],
    images: [],
    source: "company-profile-pdf",
  },
  {
    name: "Dried Chili",
    slug: "dried-chili",
    category: "Spices",
    description:
      "Red dried chili for hot pot condiments, available in piece, powder, crushed, flakes, and ring forms for seasoning and food processing.",
    details: {
      origin: "Indonesia",
      productType: "Hot Pot Condiments",
      type: "pepper/chilli",
      shape: "piece/powder/crushed/flakes/ring",
      primaryIngredient: "chilli",
      taste: "Spicy",
      color: "red",
      packaging: "Bag",
      sellingUnits: "Single item",
      packageSizePerBatch: "0.22X0.18X0.1 cm",
      grossWeightPerBatch: "0.500 kg",
      weightKg: "20",
      shelfLife: "24 months",
      specification: "0.5 mm",
      storageType: "cooler storage",
      storage: "cooler storage",
      certification: "HACCP",
      certification1: "QS",
      certification2: "HALAL",
    },
    keyBenefits: [
      "Available in multiple forms: piece, powder, crushed, flakes, and ring",
      "Hot pot condiment profile with spicy taste and red color",
      "Packed as single-item bag units with 20 kg product weight",
      "Certified with HACCP, QS, and HALAL standards",
    ],
    images: ["/images/products/dried-chili.jpg"],
    source: "company-profile-pdf",
  },
  {
    name: "Cocopeat",
    slug: "cocopeat",
    category: "Agricultural Media",
    description:
      "Cocopeat block in solid form made from eco-friendly coco peat material, suitable for garden planting, agriculture, potting, hydroponic growing medium, and vegetable or succulent cultivation.",
    details: {
      origin: "Indonesia",
      productType: "COCOPET BLOCK",
      packaging: "Block 30x30x13 CM (+/- 2CM Tolerance)",
      storage: "Low EC, moisture 10-20%",
      form: "Solid",
      feature: "Eco-Friendly",
      material: "coco peat",
      application:
        "Garden, planting, growing, plant growing, agriculture, potting, growth, growing vegetables, succulents",
      applicationSecondary: "Hydroponic Growing medium",
      moisture: "10-20%",
      washing: "Low EC",
    },
    keyBenefits: [
      "Eco-friendly solid coco peat block",
      "Suitable for planting, agriculture, and potting",
      "Can be used as hydroponic growing medium",
      "Low EC material with 10-20% moisture",
      "Standard block size 30x30x13 CM (+/- 2CM tolerance)",
    ],
    images: ["/images/products/cocopeat.jpg"],
    source: "company-profile-pdf",
  },
];

function createBackupSuffix(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  return `${year}${month}${day}-${hours}${minutes}${seconds}`;
}

function normalizeName(name: string): string {
  const cleaned = name.trim().replace(/\s+/g, " ");
  const mapped = NAME_NORMALIZATION_MAP[cleaned.toLowerCase()];
  return mapped ?? cleaned;
}

function normalizeSlug(value: string): string {
  return slugify(value, { lower: true, strict: true });
}

function normalizeSeedProduct(product: SeedCatalogProduct): SeedCatalogProduct {
  const normalizedName = normalizeName(product.name);
  return {
    ...product,
    name: normalizedName,
    slug: normalizeSlug(normalizedName),
  };
}

function toCatalogProductSchema(seed: SeedCatalogProduct) {
  const detailsEntries = Object.entries(seed.details).filter(([, value]) => Boolean(value));
  const attributes = Object.fromEntries(
    detailsEntries.map(([key, value]) => [key.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase()), value]),
  );

  return {
    id: seed.slug,
    name: seed.name,
    slug: seed.slug,
    url: "company-profile-pdf",
    category: seed.category,
    shortDescription: null,
    description: seed.description,
    details: seed.details,
    keyBenefits: seed.keyBenefits,
    images: seed.images.map((image) => ({ src: image, localSrc: null, alt: seed.name })),
    image: {
      src: null,
      localSrc: null,
      alt: `${seed.name} product image`,
    },
    attributes,
    raw: {
      scrapedAt: new Date().toISOString(),
      source: seed.source,
    },
    source: seed.source,
  };
}

async function readExistingCatalog(): Promise<ExistingCatalogProduct[]> {
  const raw = await readFile(PRODUCTS_PATH, "utf-8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error("Existing catalog format invalid: expected array");
  }
  return parsed as ExistingCatalogProduct[];
}

async function backupCatalogIfExists() {
  try {
    await access(PRODUCTS_PATH, fsConstants.F_OK);
    const backupPath = path.join(
      path.dirname(PRODUCTS_PATH),
      `products.backup-${createBackupSuffix()}.json`,
    );
    await copyFile(PRODUCTS_PATH, backupPath);
    console.log(`Backup created: ${backupPath}`);
  } catch {
    // no existing file
  }
}

async function saveCatalog(products: ExistingCatalogProduct[]) {
  await writeFile(PRODUCTS_PATH, JSON.stringify(products, null, 2), "utf-8");
}

async function run() {
  const existingProducts = await readExistingCatalog();
  const existingSlugs = new Set(
    existingProducts
      .map((product) => (typeof product.slug === "string" ? normalizeSlug(product.slug) : ""))
      .filter(Boolean),
  );

  const normalizedSeeds = newCatalogProducts.map(normalizeSeedProduct);
  const productsToAdd = normalizedSeeds.filter((product) => !existingSlugs.has(product.slug));
  const preparedProducts = productsToAdd.map(toCatalogProductSchema);
  const mergedProducts = [...existingProducts, ...preparedProducts];

  await backupCatalogIfExists();
  await saveCatalog(mergedProducts);

  console.log(`Existing products before merge: ${existingProducts.length}`);
  console.log(`Candidate new products: ${normalizedSeeds.length}`);
  console.log(`Inserted new products: ${preparedProducts.length}`);
  console.log(`Skipped duplicates: ${normalizedSeeds.length - preparedProducts.length}`);
  console.log(`Final merged products: ${mergedProducts.length}`);
}

run().catch((error: unknown) => {
  const message = error instanceof Error ? error.stack ?? error.message : "Unknown migration error";
  console.error("Append migration failed:", message);
  process.exitCode = 1;
});
