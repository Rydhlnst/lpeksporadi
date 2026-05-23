import scrapedProducts from "@/src/constants/products.json";

export type CatalogDetailRow = {
  attribute: string;
  detail: string;
};

export type CatalogDetail = {
  shortIntro: string;
  overviewRows: CatalogDetailRow[];
  packagingRows?: CatalogDetailRow[];
  description: string;
  benefits: string[];
  storageRecommendation: string;
  isFallback?: boolean;
};

export type CatalogItem = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  whatsappMessage: string;
  detail: CatalogDetail;
};

type ScrapedProduct = {
  id: string;
  name: string;
  slug: string;
  url: string;
  category: string | null;
  shortDescription?: string | null;
  description: string | null;
  details?: Record<string, string | null | undefined>;
  keyBenefits?: string[];
  images?: Array<{
    src: string | null;
    localSrc: string | null;
    alt: string;
  }>;
  image?: {
    src: string | null;
    localSrc: string | null;
    alt: string;
  };
  attributes?: Record<string, string | null | undefined>;
  source?: string;
};

const DEFAULT_BENEFITS = [
  "Export-oriented handling and quality checks",
  "Suitable for international distribution channels",
  "Supply planning support for long-term buyers",
  "Technical details can be shared based on inquiry",
];

function normalizeText(value: string | null | undefined): string | null {
  if (!value) return null;
  const cleaned = value.replace(/\s+/g, " ").trim();
  return cleaned.length > 0 ? cleaned : null;
}

function getStorageRecommendation(details: Record<string, string | null | undefined>): string {
  const storageEntry = Object.entries(details).find(([key]) => /storage/i.test(key));
  const storageValue = storageEntry ? normalizeText(storageEntry[1]) : null;
  if (storageValue) {
    return storageValue;
  }
  return "Storage recommendation depends on product type and shipment requirements. Detailed handling guide is available on request.";
}

function fromCamelCase(value: string): string {
  return value
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (firstChar) => firstChar.toUpperCase())
    .trim();
}

function toOverviewRows(
  productName: string,
  category: string,
  details: Record<string, string | null | undefined>,
): CatalogDetailRow[] {
  const rows: CatalogDetailRow[] = [
    { attribute: "Product Name", detail: productName },
    { attribute: "Category", detail: category },
  ];

  for (const [attribute, detail] of Object.entries(details)) {
    const safeAttribute = normalizeText(fromCamelCase(attribute));
    const safeDetail = normalizeText(detail);
    if (!safeAttribute || !safeDetail) continue;
    rows.push({ attribute: safeAttribute, detail: safeDetail });
  }

  return rows;
}

function toPackagingRows(
  details: Record<string, string | null | undefined>,
): CatalogDetailRow[] | undefined {
  const packagingRows = Object.entries(details)
    .filter(([attribute]) => /pack|packaging|carton|size|weight|shipping|container/i.test(attribute))
    .map(([attribute, detail]) => ({
      attribute: normalizeText(fromCamelCase(attribute)),
      detail: normalizeText(detail),
    }))
    .filter((row): row is CatalogDetailRow => Boolean(row.attribute && row.detail));

  return packagingRows.length > 0 ? packagingRows : undefined;
}

function toCatalogItem(product: ScrapedProduct): CatalogItem {
  const safeCategory = normalizeText(product.category) ?? "Uncategorized";
  const safeDescription =
    normalizeText(product.description) ??
    normalizeText(product.shortDescription) ??
    `${product.name} is available for export inquiry.`;
  const safeLongDescription = normalizeText(product.description) ?? safeDescription;
  const mergedDetails = product.details ?? product.attributes ?? {};
  const fallbackImages = product.image ? [product.image] : [];
  const mergedImages = product.images ?? fallbackImages;
  const safeImage =
    mergedImages.find((image) => image.localSrc)?.localSrc ??
    mergedImages.find((image) => image.src)?.src ??
    "/images/placeholder-product.jpg";

  return {
    id: product.id || product.slug,
    slug: product.slug,
    name: product.name,
    description: safeDescription,
    price: "By request",
    image: safeImage,
    category: safeCategory,
    whatsappMessage: `Hello, I am interested in ${product.name} from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.`,
    detail: {
      shortIntro: safeDescription,
      overviewRows: toOverviewRows(product.name, safeCategory, mergedDetails),
      packagingRows: toPackagingRows(mergedDetails),
      description: safeLongDescription,
      benefits: (product.keyBenefits ?? []).length > 0 ? (product.keyBenefits ?? []) : DEFAULT_BENEFITS,
      storageRecommendation: getStorageRecommendation(mergedDetails),
      isFallback: Object.keys(mergedDetails).length === 0,
    },
  };
}

const inputProducts = scrapedProducts as unknown as ScrapedProduct[];

export const catalogItems: CatalogItem[] = inputProducts
  .map(toCatalogItem)
  .sort((first, second) => first.name.localeCompare(second.name));

export function getCatalogItemBySlug(slug: string) {
  return catalogItems.find((item) => item.slug === slug);
}
