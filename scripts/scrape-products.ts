import { constants as fsConstants } from "node:fs";
import { access, copyFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import * as cheerio from "cheerio";
import { chromium, type Browser } from "playwright";
import slugify from "slugify";

type Product = {
  id: string;
  name: string;
  slug: string;
  url: string;
  category: string | null;
  description: string | null;
  details: Record<string, string | null>;
  keyBenefits: string[];
  images: Array<{
    src: string | null;
    localSrc: string | null;
    alt: string;
  }>;
  raw?: {
    scrapedAt: string;
    source: string;
    rawText?: string | null;
  };
};

type FailedItem = {
  url: string;
  reason: string;
};

type SummaryStats = {
  foundUrls: number;
  scrapedProducts: number;
  failedProducts: number;
  downloadedImages: number;
  failedImages: number;
  duplicateSlugs: number;
};

type FetchResult = {
  html: string | null;
  status: number | null;
  usedFallback: boolean;
  reason: string | null;
};

const BASE_URL = "https://eksporinaja.com";
const SOURCE_NAME = "eksporinaja.com";
const REQUEST_DELAY_MS = 700;
const REQUEST_TIMEOUT_MS = 25_000;
const MAX_RETRY = 2;

const PRODUCTS_PATH = path.resolve(process.cwd(), "src/constants/products.json");
const FAILED_PATH = path.resolve(process.cwd(), "src/constants/failed-products.json");
const OUTPUT_DIR = path.dirname(PRODUCTS_PATH);
const IMAGE_DIR = path.resolve(process.cwd(), "public/images/products");

const PRODUCT_URL_PATTERN = /\/product\/[^/]+\/?$/i;
const CATEGORY_URL_PATTERN = /\/product-category\//i;
const RETRYABLE_STATUS = new Set([403, 429, 500, 502, 503, 504]);
const PROTECTION_MARKERS = [
  "cloudflare",
  "attention required",
  "just a moment",
  "cf-browser-verification",
  "access denied",
  "ddos protection",
];
const SECTION_LABELS = ["Description", "Product Details", "Key Benefits"];
const KNOWN_DETAIL_LABELS = [
  "Product Name",
  "Indonesian Name",
  "Brand",
  "Product Type",
  "Flavor",
  "Texture",
  "Packaging",
  "Shelf Life",
  "Storage",
  "Origin",
  "Net Weight",
  "Packing Size",
  "Taste Profile",
  "Preparation",
  "Storage Type",
  "Storage Condition",
  "Certification",
  "Weight",
  "Single Weight",
  "Length",
  "Width",
  "Size",
  "Color",
  "Usage",
  "Specification",
  "Target Users",
  "Diameter",
];

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function cleanText(value: string | null | undefined): string | null {
  if (!value) return null;
  let normalized = value;
  if (/[\u00c3\u00c2\u00e2]/.test(normalized)) {
    const repaired = Buffer.from(normalized, "latin1").toString("utf8");
    if (scoreMojibake(repaired) < scoreMojibake(normalized)) {
      normalized = repaired;
    }
  }
  const cleaned = normalized.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  return cleaned.length > 0 ? cleaned : null;
}

function removeSectionLabel(value: string | null | undefined, label: string): string | null {
  const text = cleanText(value);
  if (!text) return null;
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`^${escaped}\\s*[:\\-\\u2013]?\\s*`, "i");
  return cleanText(text.replace(regex, ""));
}

function toCamelCase(value: string): string {
  const cleaned = value
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .toLowerCase();
  if (!cleaned) return "";
  const parts = cleaned.split(/\s+/);
  return parts
    .map((part, index) =>
      index === 0 ? part : `${part.charAt(0).toUpperCase()}${part.slice(1)}`
    )
    .join("");
}

function parseLabelValueText(value: string): Record<string, string> {
  const text = cleanText(value);
  if (!text) return {};

  const sortedLabels = [...KNOWN_DETAIL_LABELS].sort((a, b) => b.length - a.length);
  const escapedLabels = sortedLabels.map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const labelPattern = new RegExp(`(${escapedLabels.join("|")})\\s*:\\s*`, "gi");
  const matches = Array.from(text.matchAll(labelPattern));
  const result: Record<string, string> = {};

  if (matches.length > 0) {
    for (let index = 0; index < matches.length; index += 1) {
      const current = matches[index];
      const next = matches[index + 1];
      const keyLabel = cleanText(current[1]);
      const valueStart = (current.index ?? 0) + current[0].length;
      const valueEnd = next?.index ?? text.length;
      const parsedValue = cleanText(text.slice(valueStart, valueEnd));
      if (!keyLabel || !parsedValue) continue;
      const key = toCamelCase(keyLabel);
      if (!key || result[key]) continue;
      result[key] = parsedValue;
    }
    return result;
  }

  const genericPattern = /([A-Za-z][A-Za-z0-9/&(),.+\-\s]{1,60}?)\s*:\s*([^:]+?)(?=\s+[A-Za-z][A-Za-z0-9/&(),.+\-\s]{1,60}?\s*:|$)/g;
  for (const match of text.matchAll(genericPattern)) {
    const keyLabel = cleanText(match[1]);
    const parsedValue = cleanText(match[2]);
    if (!keyLabel || !parsedValue) continue;
    const key = toCamelCase(keyLabel);
    if (!key || result[key]) continue;
    result[key] = parsedValue;
  }

  return result;
}

function scoreMojibake(input: string): number {
  const mojibakeHits = (input.match(/[\u00c3\u00c2\u00e2][\w]/g) ?? []).length;
  const replacementChars = (input.match(/\ufffd/g) ?? []).length;
  return mojibakeHits * 3 + replacementChars * 5;
}

function ensureTrailingSlash(urlString: string): string {
  try {
    const url = new URL(urlString);
    if (!url.pathname.endsWith("/")) {
      url.pathname = `${url.pathname}/`;
    }
    return url.toString();
  } catch {
    return urlString;
  }
}

function normalizeUrl(candidate: string, base = BASE_URL): string | null {
  try {
    const url = new URL(candidate, base);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    if (url.hostname !== new URL(BASE_URL).hostname) return null;
    url.hash = "";
    url.search = "";
    const normalized = ensureTrailingSlash(url.toString());
    return normalized;
  } catch {
    return null;
  }
}

function isProductUrl(urlString: string): boolean {
  try {
    const url = new URL(urlString);
    if (CATEGORY_URL_PATTERN.test(url.pathname)) return false;
    return PRODUCT_URL_PATTERN.test(url.pathname);
  } catch {
    return false;
  }
}

function isCategoryUrl(urlString: string): boolean {
  try {
    const url = new URL(urlString);
    return CATEGORY_URL_PATTERN.test(url.pathname);
  } catch {
    return false;
  }
}

function toAbsoluteUrl(value: string | null | undefined, base: string): string | null {
  const text = cleanText(value);
  if (!text) return null;
  try {
    return new URL(text, base).toString();
  } catch {
    return null;
  }
}

function pickFirstFromSrcset(srcset: string | null | undefined, base: string): string | null {
  const text = cleanText(srcset);
  if (!text) return null;
  const firstPart = text.split(",").map((item) => item.trim()).find(Boolean);
  if (!firstPart) return null;
  const urlPart = firstPart.split(" ")[0];
  return toAbsoluteUrl(urlPart, base);
}

function isLikelyProtectionPage(html: string, status: number | null): boolean {
  if (status !== null && RETRYABLE_STATUS.has(status)) return true;
  const lower = html.toLowerCase();
  return PROTECTION_MARKERS.some((marker) => lower.includes(marker));
}

function isLikelyProductPage(html: string): boolean {
  const $ = cheerio.load(html);
  return (
    $("h1.product_title").length > 0 ||
    $(".woocommerce-product-gallery").length > 0 ||
    $(".woocommerce-product-details__short-description").length > 0 ||
    $("body").hasClass("single-product") ||
    $('meta[property="og:type"][content*="product"]').length > 0
  );
}

async function fetchWithTimeout(url: string): Promise<{ status: number | null; html: string | null; reason: string | null }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
    });
    const bytes = Buffer.from(await res.arrayBuffer());
    const utf8 = bytes.toString("utf8");
    const latin1 = bytes.toString("latin1");
    const html = scoreMojibake(utf8) <= scoreMojibake(latin1) ? utf8 : latin1;
    return { status: res.status, html, reason: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown fetch error";
    return { status: null, html: null, reason: message };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchWithRetry(url: string): Promise<{ status: number | null; html: string | null; reason: string | null }> {
  let lastReason: string | null = null;
  let lastStatus: number | null = null;
  let lastHtml: string | null = null;

  for (let attempt = 0; attempt <= MAX_RETRY; attempt += 1) {
    await sleep(REQUEST_DELAY_MS);
    const response = await fetchWithTimeout(url);
    lastReason = response.reason;
    lastStatus = response.status;
    lastHtml = response.html;

    if (response.html && response.status && response.status >= 200 && response.status < 300) {
      if (!isLikelyProtectionPage(response.html, response.status)) {
        return response;
      }
      lastReason = `Protection page detected (${response.status})`;
    } else if (response.status !== null) {
      lastReason = `Failed ${response.status}`;
    }
  }

  return {
    status: lastStatus,
    html: lastHtml,
    reason: lastReason ?? "Unknown fetch failure",
  };
}

async function fetchWithPlaywright(url: string, browser: Browser): Promise<{ html: string | null; reason: string | null }> {
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: REQUEST_TIMEOUT_MS });
    await page.waitForTimeout(1_500);
    const html = await page.content();
    await page.close();
    return { html, reason: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Playwright fallback failed";
    return { html: null, reason: message };
  }
}

async function fetchHtmlWithFallback(url: string, browser: Browser): Promise<FetchResult> {
  const normal = await fetchWithRetry(url);
  if (
    normal.html &&
    normal.status &&
    normal.status >= 200 &&
    normal.status < 300 &&
    !isLikelyProtectionPage(normal.html, normal.status)
  ) {
    return {
      html: normal.html,
      status: normal.status,
      usedFallback: false,
      reason: null,
    };
  }

  const fallback = await fetchWithPlaywright(url, browser);
  if (!fallback.html) {
    return {
      html: normal.html,
      status: normal.status,
      usedFallback: true,
      reason: fallback.reason ?? normal.reason ?? "Fallback failed",
    };
  }

  return {
    html: fallback.html,
    status: normal.status,
    usedFallback: true,
    reason: null,
  };
}

function extractUrlsFromXml(xmlContent: string, base = BASE_URL): string[] {
  const urls = new Set<string>();
  const xml = cheerio.load(xmlContent, { xml: true });
  xml("loc").each((_, el) => {
    const raw = cleanText(xml(el).text());
    if (!raw) return;
    const normalized = normalizeUrl(raw, base);
    if (normalized) urls.add(normalized);
  });
  return Array.from(urls);
}

function extractAnchors(html: string, currentUrl: string): string[] {
  const urls = new Set<string>();
  const $ = cheerio.load(html);
  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    const normalized = normalizeUrl(href ?? "", currentUrl);
    if (normalized) urls.add(normalized);
  });
  return Array.from(urls);
}

async function discoverUrlsFromSitemap(browser: Browser, failed: FailedItem[]): Promise<Set<string>> {
  const found = new Set<string>();
  const pending = [
    `${BASE_URL}/sitemap.xml`,
    `${BASE_URL}/product-sitemap.xml`,
  ];
  const visited = new Set<string>();

  while (pending.length > 0) {
    const current = pending.shift();
    if (!current || visited.has(current)) continue;
    visited.add(current);

    const result = await fetchHtmlWithFallback(current, browser);
    if (!result.html) {
      failed.push({
        url: current,
        reason: result.reason ?? "Failed loading sitemap",
      });
      continue;
    }

    const candidates = extractUrlsFromXml(result.html, current);
    for (const candidate of candidates) {
      if (candidate.includes("sitemap")) {
        if (!visited.has(candidate)) pending.push(candidate);
        continue;
      }
      if (isProductUrl(candidate)) found.add(candidate);
      if (isCategoryUrl(candidate)) found.add(candidate);
    }
  }

  return found;
}

async function crawlCategories(
  seedUrls: Set<string>,
  browser: Browser,
  failed: FailedItem[],
): Promise<{ productUrls: Set<string>; discoveredCategoryUrls: Set<string> }> {
  const productUrls = new Set<string>();
  const categoryUrls = new Set<string>();
  const queue = Array.from(seedUrls).filter(isCategoryUrl);
  const visited = new Set<string>();

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current || visited.has(current)) continue;
    visited.add(current);
    categoryUrls.add(current);

    const pageResult = await fetchHtmlWithFallback(current, browser);
    if (!pageResult.html) {
      failed.push({
        url: current,
        reason: pageResult.reason ?? "Failed category crawl",
      });
      continue;
    }

    const links = extractAnchors(pageResult.html, current);
    for (const link of links) {
      if (isProductUrl(link)) productUrls.add(link);
      if (isCategoryUrl(link) && !visited.has(link)) queue.push(link);
      if (/\/page\/\d+\/?$/i.test(new URL(link).pathname) && !visited.has(link)) {
        queue.push(link);
      }
    }
  }

  return { productUrls, discoveredCategoryUrls: categoryUrls };
}

async function crawlHomepageForProductUrls(browser: Browser, failed: FailedItem[]): Promise<Set<string>> {
  const productUrls = new Set<string>();
  const queue = [BASE_URL];
  const visited = new Set<string>();
  const maxPages = 120;

  while (queue.length > 0 && visited.size < maxPages) {
    const current = queue.shift();
    if (!current || visited.has(current)) continue;
    visited.add(current);

    const result = await fetchHtmlWithFallback(current, browser);
    if (!result.html) {
      failed.push({
        url: current,
        reason: result.reason ?? "Failed homepage crawl",
      });
      continue;
    }

    const links = extractAnchors(result.html, current);
    for (const link of links) {
      if (isProductUrl(link)) {
        productUrls.add(link);
        continue;
      }

      if (
        link.startsWith(BASE_URL) &&
        !visited.has(link) &&
        (isCategoryUrl(link) || /\/(shop|products?|catalog)/i.test(new URL(link).pathname))
      ) {
        queue.push(link);
      }
    }
  }

  return productUrls;
}

function readMetaContent($: cheerio.CheerioAPI, selector: string): string | null {
  const content = cleanText($(selector).attr("content"));
  return content;
}

function extractProductName($: cheerio.CheerioAPI): string | null {
  return (
    cleanText($("h1.product_title").first().text()) ??
    cleanText($("h1").first().text()) ??
    readMetaContent($, 'meta[property="og:title"]')
  );
}

function extractRawDescriptionText($: cheerio.CheerioAPI): string | null {
  const blocks = [
    cleanText($("#tab-description").first().text()),
    cleanText($(".woocommerce-Tabs-panel--description").first().text()),
    cleanText($(".product-description").first().text()),
    cleanText($(".woocommerce-product-details__short-description").first().text()),
    readMetaContent($, 'meta[property="og:description"]'),
  ].filter(Boolean) as string[];

  return blocks[0] ?? null;
}

function splitProductSections(rawText: string, productName: string): {
  description: string | null;
  detailsText: string | null;
  benefitsText: string | null;
} {
  const text = cleanText(rawText) ?? "";
  const normalized = cleanText(
    text.replace(new RegExp(`^${productName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*`, "i"), "")
  ) ?? text;

  const detailsMatch = /product details/i.exec(normalized);
  const benefitsMatch = /key benefits?/i.exec(normalized);

  const detailsIndex = detailsMatch?.index ?? -1;
  const benefitsIndex = benefitsMatch?.index ?? -1;

  const descriptionEnd =
    detailsIndex >= 0 && benefitsIndex >= 0
      ? Math.min(detailsIndex, benefitsIndex)
      : detailsIndex >= 0
        ? detailsIndex
        : benefitsIndex >= 0
          ? benefitsIndex
          : normalized.length;

  let description = cleanText(normalized.slice(0, descriptionEnd));
  description = removeSectionLabel(description, "Description");
  for (const label of SECTION_LABELS) {
    description = removeSectionLabel(description, label);
  }

  let detailsText: string | null = null;
  if (detailsIndex >= 0) {
    const detailsEnd = benefitsIndex > detailsIndex ? benefitsIndex : normalized.length;
    detailsText = cleanText(normalized.slice(detailsIndex, detailsEnd));
    detailsText = removeSectionLabel(detailsText, "Product Details");
  }

  let benefitsText: string | null = null;
  if (benefitsIndex >= 0) {
    benefitsText = cleanText(normalized.slice(benefitsIndex));
    benefitsText = removeSectionLabel(benefitsText, "Key Benefits");
  }

  return {
    description,
    detailsText,
    benefitsText,
  };
}

function extractCategory($: cheerio.CheerioAPI): string | null {
  const candidates = [
    cleanText($(".posted_in a").first().text()),
    cleanText($('a[href*="/product-category/"]').first().text()),
    cleanText($(".woocommerce-breadcrumb a").last().text()),
    cleanText($('nav[aria-label*="breadcrumb"] a').last().text()),
  ].filter(Boolean) as string[];

  return candidates[0] ?? null;
}

function extractImages(
  $: cheerio.CheerioAPI,
  pageUrl: string,
  fallbackName: string,
): Array<{ src: string | null; localSrc: string | null; alt: string }> {
  const selectors = [
    '.woocommerce-product-gallery__image img[data-src]',
    '.woocommerce-product-gallery__image img[src]',
    "img.wp-post-image[data-src]",
    "img.wp-post-image[src]",
  ];

  const images: Array<{ src: string | null; localSrc: string | null; alt: string }> = [];
  for (const selector of selectors) {
    const img = $(selector).first();
    if (!img.length) continue;
    const src =
      toAbsoluteUrl(img.attr("data-src"), pageUrl) ??
      toAbsoluteUrl(img.attr("src"), pageUrl) ??
      pickFirstFromSrcset(img.attr("srcset"), pageUrl);
    if (!src) continue;
    images.push({
      src,
      localSrc: null,
      alt: cleanText(img.attr("alt")) ?? `${fallbackName} product image`,
    });
    break;
  }

  if (images.length === 0) {
    const fallbackSrc =
      toAbsoluteUrl(readMetaContent($, 'meta[property="og:image"]'), pageUrl) ??
      pickFirstFromSrcset($("img.wp-post-image").first().attr("srcset"), pageUrl);
    if (fallbackSrc) {
      images.push({
        src: fallbackSrc,
        localSrc: null,
        alt: `${fallbackName} product image`,
      });
    }
  }

  return images;
}

function addDetail(
  target: Map<string, string | null>,
  key: string | null | undefined,
  value: string | null | undefined,
) {
  const normalizedKey = key ? toCamelCase(key) : "";
  const normalizedValue = cleanText(value);
  if (!normalizedKey || !normalizedValue) return;
  if (!target.has(normalizedKey)) {
    target.set(normalizedKey, normalizedValue);
  }
}

function extractKeyValuePairsFromText(text: string): Array<{ key: string; value: string }> {
  const pattern = /([A-Za-z][A-Za-z0-9/&(),.+\-\s]{1,60}?):\s*/g;
  const matches = Array.from(text.matchAll(pattern));
  if (matches.length === 0) return [];

  const pairs: Array<{ key: string; value: string }> = [];
  for (let index = 0; index < matches.length; index += 1) {
    const current = matches[index];
    const next = matches[index + 1];
    const key = cleanText(current[1]);
    const valueStart = (current.index ?? 0) + current[0].length;
    const valueEnd = next?.index ?? text.length;
    const rawValue = text.slice(valueStart, valueEnd);
    const value = cleanText(rawValue);
    if (key && value) {
      pairs.push({ key, value });
    }
  }
  return pairs;
}

function extractProductDetails(
  $: cheerio.CheerioAPI,
  detailsText: string | null,
): Record<string, string | null> {
  const detailMap = new Map<string, string | null>();

  if (detailsText) {
    const inlinePairs = parseLabelValueText(detailsText);
    for (const [key, value] of Object.entries(inlinePairs)) {
      addDetail(detailMap, key, value);
    }
  }

  $("table.woocommerce-product-attributes tr").each((_, row) => {
    const th = cleanText($(row).find("th").first().text());
    const td = cleanText($(row).find("td").first().text());
    addDetail(detailMap, th, td);
  });

  $("table").each((_, table) => {
    const tableEl = $(table);
    tableEl.find("tr").each((__, row) => {
      const cells = $(row).find("th,td");
      if (cells.length < 2) return;
      const key = cleanText(cells.eq(0).text());
      const value = cleanText(cells.eq(1).text());
      addDetail(detailMap, key, value);
    });
  });

  $("li, p").each((_, node) => {
    const text = cleanText($(node).text());
    if (!text || !text.includes(":")) return;
    const pairs = parseLabelValueText(text);
    if (Object.keys(pairs).length > 0) {
      for (const [key, value] of Object.entries(pairs)) {
        addDetail(detailMap, key, value);
      }
    }
  });

  return Object.fromEntries(detailMap.entries());
}

function extractKeyBenefits($: cheerio.CheerioAPI, benefitsText: string | null): string[] {
  const benefitSet = new Set<string>();

  const addBenefit = (value: string | null) => {
    const cleaned = cleanText(value);
    if (!cleaned) return;
    for (const label of SECTION_LABELS) {
      const sanitized = removeSectionLabel(cleaned, label);
      if (sanitized) {
        benefitSet.add(sanitized);
        return;
      }
    }
    benefitSet.add(cleaned);
  };

  $("ul li, ol li").each((_, node) => {
    const parentText = cleanText($(node).closest("section,div,article").first().text()) ?? "";
    if (/key benefits?/i.test(parentText)) {
      addBenefit($(node).text());
    }
  });

  if (benefitSet.size === 0 && benefitsText) {
    const normalized = benefitsText.replace(/\u2022/g, "\n").replace(/\s+-\s+/g, "\n");
    normalized
      .split(/\n+/)
      .map((line) => cleanText(line))
      .forEach((line) => {
        if (!line) return;
        if (/^key benefits?/i.test(line)) return;
        addBenefit(line);
      });
  }

  return Array.from(benefitSet.values()).filter((value) => !/^key benefits?/i.test(value));
}

function shouldFallbackToPlaywright(html: string): boolean {
  if (!html) return true;
  if (isLikelyProtectionPage(html, null)) return true;
  return !isLikelyProductPage(html);
}

function cleanReadableDescription(description: string | null, productName: string): string | null {
  let value = cleanText(description);
  if (!value) return null;

  value = removeSectionLabel(value, "Description") ?? value;
  value = value.replace(/\bDescription\b\s*/gi, "");
  value = value.split(/\bProduct Details\b/i)[0] ?? value;
  value = value.split(/\bKey Benefits?\b/i)[0] ?? value;

  const escapedName = productName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  value = value.replace(new RegExp(`^${escapedName}\\s*`, "i"), "");
  value = value.replace(new RegExp(`^${escapedName}\\s*`, "i"), "");

  const detailStartPattern =
    /\b(?:Brand|Product Type|Flavor|Texture|Packaging|Shelf Life|Storage|Origin|Net Weight|Packing Size|Taste Profile|Preparation|Storage Type|Certification)\s*:/i;
  const detailStart = value.search(detailStartPattern);
  if (detailStart > 0) {
    value = value.slice(0, detailStart);
  }

  const cleaned = cleanText(value);
  if (!cleaned) return null;
  return cleaned;
}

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

function extensionFromContentType(contentType: string | null): string {
  if (!contentType) return ".jpg";
  const lower = contentType.toLowerCase();
  if (lower.includes("image/png")) return ".png";
  if (lower.includes("image/webp")) return ".webp";
  if (lower.includes("image/jpeg") || lower.includes("image/jpg")) return ".jpg";
  return ".jpg";
}

async function downloadImage(
  imageUrl: string,
  slug: string,
): Promise<{ localSrc: string | null; failedReason: string | null }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(imageUrl, {
      signal: controller.signal,
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        referer: BASE_URL,
      },
    });

    if (!response.ok) {
      return { localSrc: null, failedReason: `Image failed ${response.status}` };
    }

    const contentType = response.headers.get("content-type");
    const extension = extensionFromContentType(contentType);
    const bytes = Buffer.from(await response.arrayBuffer());
    const filename = `${slug}${extension}`;
    const outputPath = path.join(IMAGE_DIR, filename);
    await writeFile(outputPath, bytes);

    return {
      localSrc: `/images/products/${filename}`,
      failedReason: null,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Image download failed";
    return { localSrc: null, failedReason: message };
  } finally {
    clearTimeout(timeout);
  }
}

async function ensureOutputDirectories() {
  await mkdir(OUTPUT_DIR, { recursive: true });
  await mkdir(IMAGE_DIR, { recursive: true });
}

async function backupProductsIfExists() {
  try {
    await access(PRODUCTS_PATH, fsConstants.F_OK);
    const backupPath = path.join(OUTPUT_DIR, `products.backup-${createBackupSuffix()}.json`);
    await copyFile(PRODUCTS_PATH, backupPath);
    console.log(`Backup created: ${backupPath}`);
  } catch {
    // No existing file, skip backup.
  }
}

function buildProductFromHtml(html: string, url: string): Product | null {
  const $ = cheerio.load(html);
  const name = extractProductName($);
  if (!name) return null;

  const slug = slugify(name, { lower: true, strict: true });
  if (!slug) return null;

  const rawDescriptionText = extractRawDescriptionText($);
  const sections = splitProductSections(rawDescriptionText ?? "", name);
  const description = cleanReadableDescription(sections.description, name);
  const details = extractProductDetails($, sections.detailsText);
  const keyBenefits = extractKeyBenefits($, sections.benefitsText);
  const category = extractCategory($);
  const images = extractImages($, url, name);

  return {
    id: slug,
    name,
    slug,
    url,
    category,
    description,
    details,
    keyBenefits,
    images,
    raw: {
      scrapedAt: new Date().toISOString(),
      source: SOURCE_NAME,
      rawText: rawDescriptionText,
    },
  };
}

async function run() {
  console.log("Starting product scrape...");
  await ensureOutputDirectories();
  await backupProductsIfExists();

  const failed: FailedItem[] = [];
  const stats: SummaryStats = {
    foundUrls: 0,
    scrapedProducts: 0,
    failedProducts: 0,
    downloadedImages: 0,
    failedImages: 0,
    duplicateSlugs: 0,
  };

  const browser = await chromium.launch({ headless: true });
  try {
    const discoveredFromSitemap = await discoverUrlsFromSitemap(browser, failed);
    const categorySeed = new Set(Array.from(discoveredFromSitemap).filter(isCategoryUrl));
    const directProductUrls = new Set(Array.from(discoveredFromSitemap).filter(isProductUrl));

    const categoryCrawl = await crawlCategories(categorySeed, browser, failed);
    const homepageProductUrls = await crawlHomepageForProductUrls(browser, failed);

    const allProductUrls = new Set<string>([
      ...directProductUrls,
      ...categoryCrawl.productUrls,
      ...homepageProductUrls,
    ]);

    const sortedProductUrls = Array.from(allProductUrls).sort();
    stats.foundUrls = sortedProductUrls.length;
    console.log(`Discovered product URLs: ${stats.foundUrls}`);

    const products: Product[] = [];
    const slugSet = new Set<string>();
    const urlSet = new Set<string>();

    for (const productUrl of sortedProductUrls) {
      if (urlSet.has(productUrl)) continue;
      urlSet.add(productUrl);

      await sleep(REQUEST_DELAY_MS);
      const fetched = await fetchHtmlWithFallback(productUrl, browser);
      if (!fetched.html) {
        failed.push({ url: productUrl, reason: fetched.reason ?? "Failed fetching product page" });
        continue;
      }

      let html = fetched.html;
      if (shouldFallbackToPlaywright(html) && !fetched.usedFallback) {
        const fallback = await fetchWithPlaywright(productUrl, browser);
        if (fallback.html) html = fallback.html;
      }

      const product = buildProductFromHtml(html, productUrl);
      if (!product) {
        failed.push({
          url: productUrl,
          reason: "Failed extracting required product fields",
        });
        continue;
      }

      if (slugSet.has(product.slug)) {
        stats.duplicateSlugs += 1;
        failed.push({
          url: productUrl,
          reason: `Duplicate slug: ${product.slug}`,
        });
        continue;
      }

      slugSet.add(product.slug);

      if (product.images.length > 0) {
        const currentImage = product.images[0];
        if (currentImage?.src) {
          const imageResult = await downloadImage(currentImage.src, product.slug);
          if (imageResult.localSrc) {
            currentImage.localSrc = imageResult.localSrc;
            stats.downloadedImages += 1;
          } else {
            stats.failedImages += 1;
            failed.push({
              url: productUrl,
              reason: `Image download failed: ${imageResult.failedReason ?? "unknown error"}`,
            });
          }
        }
      } else {
        stats.failedImages += 1;
        failed.push({
          url: productUrl,
          reason: "Image source not found",
        });
      }

      products.push(product);
    }

    stats.scrapedProducts = products.length;
    stats.failedProducts = failed.length;

    const prettyProducts = JSON.stringify(products, null, 2);
    const prettyFailed = JSON.stringify(failed, null, 2);

    await writeFile(PRODUCTS_PATH, prettyProducts, "utf-8");
    await writeFile(FAILED_PATH, prettyFailed, "utf-8");

    console.log(`Found URLs: ${stats.foundUrls}`);
    console.log(`Scraped Products: ${stats.scrapedProducts}`);
    console.log(`Failed Products: ${stats.failedProducts}`);
    console.log(`Downloaded Images: ${stats.downloadedImages}`);
    console.log(`Failed Images: ${stats.failedImages}`);
    console.log(`Duplicate Slugs: ${stats.duplicateSlugs}`);
    console.log(`Output: ${PRODUCTS_PATH}`);
    console.log(`Output: ${FAILED_PATH}`);
  } finally {
    await browser.close();
  }
}

// NOTE: Scraped images from third-party websites must be verified for usage rights before production use.
run().catch(async (error: unknown) => {
  const message = error instanceof Error ? error.stack ?? error.message : "Unknown scraper error";
  console.error("Scraper failed:", message);
  process.exitCode = 1;
});
