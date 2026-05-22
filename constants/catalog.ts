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

function createFallbackDetail(name: string, category: string, description: string): CatalogDetail {
  return {
    shortIntro: description,
    overviewRows: [
      { attribute: "Product Name", detail: name },
      { attribute: "Category", detail: category },
      { attribute: "Shelf Life", detail: "On request" },
      { attribute: "Specification", detail: "On request" },
      { attribute: "Packaging", detail: "On request" },
    ],
    description,
    benefits: [
      "Export-oriented handling and quality checks",
      "Suitable for international distribution channels",
      "Supply planning support for long-term buyers",
      "Technical details can be shared based on inquiry",
    ],
    storageRecommendation:
      "Storage recommendation depends on product type and shipment requirements. Detailed handling guide is available on request.",
    isFallback: true,
  };
}

export const catalogItems: CatalogItem[] = [
  {
    id: "product-1",
    slug: "coconut-charcoal",
    name: "Coconut Charcoal",
    description:
      "High-quality coconut charcoal suitable for commercial and export needs, processed from selected coconut shell materials for consistent performance.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Coconut-Based Products",
    whatsappMessage:
      "Hello, I am interested in Coconut Charcoal from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: createFallbackDetail(
      "Coconut Charcoal",
      "Coconut-Based Products",
      "High-quality coconut charcoal suitable for various commercial and export needs."
    ),
  },
  {
    id: "product-2",
    slug: "fried-shallots",
    name: "Fried Shallots",
    description:
      "Crispy fried shallots made from selected shallots, suitable for food service, retail packaging, restaurants, and international food suppliers.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Agricultural Products",
    whatsappMessage:
      "Hello, I am interested in Fried Shallots from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: {
      shortIntro:
        "Crispy fried shallots made from selected shallots and processed with factory-grade production standards. Suitable for food service, retail packaging, restaurants, distributors, and international food suppliers.",
      overviewRows: [
        { attribute: "Product Name", detail: "Crispy Fried Shallots" },
        {
          attribute: "Indonesian Name",
          detail: "Bawang Goreng Renyah Kualitas Terbaik Buatan Pabrik",
        },
        { attribute: "Keyword", detail: "Bawang goreng / Fried shallots" },
        { attribute: "Shelf Life", detail: "12 months" },
        { attribute: "Specification", detail: "1-3 mm, 3x3 mm, 5x5 mm, 10x10 mm" },
        { attribute: "Size", detail: "1-3 mm, 3x3 mm, 5x5 mm, 10x10 mm" },
        { attribute: "Color", detail: "Yellow, white, red" },
        { attribute: "Weight", detail: "20 kg" },
        { attribute: "Single Weight", detail: "20 kg/carton" },
        { attribute: "Storage Type", detail: "Temperature <= 25C, humidity <= 60%" },
        {
          attribute: "Storage Condition",
          detail: "Store in dry, cool, airtight, and well-ventilated conditions",
        },
        {
          attribute: "Certification",
          detail: "ISO 9001, ISO 22000, BRC, Kosher, Halal, GAP",
        },
      ],
      description:
        "Our fried shallots are produced to deliver a crispy texture, consistent size, and rich shallot aroma. Suitable for food topping, seasoning ingredient, instant food component, restaurant supply, and retail food product.",
      benefits: [
        "Crispy texture and consistent quality",
        "Suitable for food industry and retail distribution",
        "Available in multiple size specifications",
        "Long shelf life up to 12 months",
        "Produced with export-oriented quality standards",
        "Supports international certification requirements",
      ],
      storageRecommendation:
        "Store in a dry and cool place with temperature below or equal to 25C and humidity below or equal to 60%. Keep sealed, airtight, and away from direct sunlight or high moisture areas.",
    },
  },
  {
    id: "product-3",
    slug: "frozen-banana-leaves",
    name: "Frozen Banana Leaves",
    description:
      "Selected banana leaves prepared and frozen to maintain freshness and usability for food wrapping, traditional cooking, and food presentation.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Fresh & Frozen Food Products",
    whatsappMessage:
      "Hello, I am interested in Frozen Banana Leaves from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: {
      shortIntro:
        "Frozen banana leaves made from selected natural banana leaves and prepared without additional ingredients. Suitable for food wrapping, traditional cooking, food presentation, and spice or herb packaging.",
      overviewRows: [
        { attribute: "Product Name", detail: "Frozen Banana Leaves" },
        { attribute: "Indonesian Name", detail: "Daun Pisang Beku" },
        { attribute: "Specification", detail: "100% natural, without additional ingredients" },
        { attribute: "Storage Type", detail: "Frozen" },
        { attribute: "Weight", detail: "1000 kg" },
        { attribute: "Length", detail: "1-1.5 m" },
        { attribute: "Width", detail: "25-30 cm" },
        {
          attribute: "Usage",
          detail: "Food wrapping, cake wrapping, spices and herbs packaging",
        },
        { attribute: "Packaging", detail: "500 g, 1 kg per bag, 10 kg per carton" },
        { attribute: "Shelf Life", detail: "24 months" },
      ],
      packagingRows: [
        {
          attribute: "Packaging Details",
          detail: "0.5-1 kg per PE bag, then 10 kg per carton box, or based on customer requirements",
        },
      ],
      description:
        "Our frozen banana leaves are selected and processed to preserve natural quality, flexibility, and usability. Common uses include traditional food wrapping, cooking, cake packaging, spice packaging, and food presentation.",
      benefits: [
        "100% natural banana leaves",
        "No additional ingredients",
        "Frozen storage for longer shelf life",
        "Suitable for food wrapping and traditional cooking",
        "Available in retail and bulk packaging options",
        "Can be packed based on customer requirements",
      ],
      storageRecommendation:
        "Keep product in frozen storage to maintain freshness, texture, and quality. Avoid repeated thawing and freezing.",
    },
  },
  {
    id: "product-4",
    slug: "frozen-tuna-fillet",
    name: "Frozen Tuna Fillet",
    description:
      "Frozen tuna fillet processed for export needs and suitable for seafood distributors, restaurants, and food processing businesses.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Marine Products",
    whatsappMessage:
      "Hello, I am interested in Frozen Tuna Fillet from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: createFallbackDetail(
      "Frozen Tuna Fillet",
      "Marine Products",
      "Frozen tuna fillet processed for export needs and suitable for seafood distribution channels."
    ),
  },
  {
    id: "product-5",
    slug: "fresh-cabbage",
    name: "Fresh Cabbage",
    description:
      "Fresh cabbage sourced from local agricultural producers and prepared for wholesale, retail, and food supply chains.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Agricultural Products",
    whatsappMessage:
      "Hello, I am interested in Fresh Cabbage from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: createFallbackDetail(
      "Fresh Cabbage",
      "Agricultural Products",
      "Fresh cabbage sourced from local agricultural producers for wholesale and retail supply."
    ),
  },
  {
    id: "product-6",
    slug: "shrimp",
    name: "Shrimp",
    description:
      "Fresh shrimp supplied for seafood markets, restaurants, and international buyers with careful attention to freshness and handling.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Marine Products",
    whatsappMessage:
      "Hello, I am interested in Shrimp from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: createFallbackDetail(
      "Shrimp",
      "Marine Products",
      "Fresh shrimp supplied for seafood markets, restaurants, and international buyers."
    ),
  },
  {
    id: "product-7",
    slug: "betel-sirih-leaf",
    name: "Betel / Sirih Leaf",
    description:
      "Selected betel leaves for traditional, herbal, and commercial needs for buyers seeking Indonesian natural leaf products.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Natural Plant-Based Products",
    whatsappMessage:
      "Hello, I am interested in Betel / Sirih Leaf from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: createFallbackDetail(
      "Betel / Sirih Leaf",
      "Natural Plant-Based Products",
      "Selected betel leaves for traditional, herbal, and commercial needs."
    ),
  },
  {
    id: "product-8",
    slug: "turmeric",
    name: "Turmeric",
    description:
      "Turmeric suitable for food, spice, herbal, and processing industries, known for strong color, aroma, and natural value.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Spices & Herbs",
    whatsappMessage:
      "Hello, I am interested in Turmeric from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: createFallbackDetail(
      "Turmeric",
      "Spices & Herbs",
      "Turmeric suitable for food, spice, herbal, and processing industries."
    ),
  },
  {
    id: "product-9",
    slug: "dried-chili",
    name: "Dried Chili",
    description:
      "Dried chili sourced and processed for spice markets, food manufacturers, and distributors, suitable for long-term storage and export.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Spices & Herbs",
    whatsappMessage:
      "Hello, I am interested in Dried Chili from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: createFallbackDetail(
      "Dried Chili",
      "Spices & Herbs",
      "Dried chili sourced and processed for spice markets and international distribution."
    ),
  },
  {
    id: "product-10",
    slug: "cocopeat",
    name: "Cocopeat",
    description:
      "Cocopeat made from coconut fiber, suitable for agriculture, horticulture, planting media, and farming applications.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Natural Plant-Based Products",
    whatsappMessage:
      "Hello, I am interested in Cocopeat from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: createFallbackDetail(
      "Cocopeat",
      "Natural Plant-Based Products",
      "Cocopeat made from coconut fiber for agriculture, horticulture, and planting media."
    ),
  },
  {
    id: "product-11",
    slug: "coffee",
    name: "Coffee",
    description:
      "Selected Indonesian coffee products suitable for local and international buyers, including suppliers, distributors, and retail businesses.",
    price: "By request",
    image: "/images/placeholder-product.jpg",
    category: "Agricultural Products",
    whatsappMessage:
      "Hello, I am interested in Coffee from PT Exporindo Agro Lestari. Please share specification, MOQ, and pricing.",
    detail: createFallbackDetail(
      "Coffee",
      "Agricultural Products",
      "Selected Indonesian coffee products suitable for local and international buyers."
    ),
  },
];

export function getCatalogItemBySlug(slug: string) {
  return catalogItems.find((item) => item.slug === slug);
}
