"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Container } from "@/components/layout/container";
import { catalogItems } from "@/constants/catalog";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type SortOption = "default" | "name-asc" | "name-desc";
type CatalogItem = (typeof catalogItems)[number];
type FetchCatalogParams = {
  query: string;
  selectedCategories: string[];
  inStockOnly: boolean;
  sortBy: SortOption;
};

const ITEMS_PER_PAGE = 9;
const DESCRIPTION_MAX_CHARS = 140;
const SEARCH_DEBOUNCE_MS = 800;

function truncateText(text: string, maxChars: number) {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxChars) return normalized;
  return `${normalized.slice(0, maxChars).trimEnd()}...`;
}

const allCategories = Array.from(new Set(catalogItems.map((item) => item.category)));
const topRatedItems = catalogItems.slice(0, 5);

function detailHref(slug: string) {
  return `/catalog/${slug}`;
}

async function fetchCatalogItems({
  query,
  selectedCategories,
  inStockOnly,
  sortBy,
}: FetchCatalogParams): Promise<CatalogItem[]> {
  const normalizedQuery = query.trim().toLowerCase();

  const items = catalogItems.filter((item) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery);

    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(item.category);

    const itemInStock = true;
    const matchesStock = !inStockOnly || itemInStock;

    return matchesQuery && matchesCategory && matchesStock;
  });

  const sorted = [...items];

  if (sortBy === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortBy === "name-desc") {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  }

  return sorted;
}

export function CatalogMarketplaceSection() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(true);
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [filteredItems, setFilteredItems] = useState<CatalogItem[]>(catalogItems);
  const [isFetching, setIsFetching] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const visibleCategories = showAllCategories ? allCategories : allCategories.slice(0, 6);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((value) => value !== category) : [...prev, category]
    );
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let isActive = true;

    const loadCatalogItems = async () => {
      setIsFetching(true);
      const items = await fetchCatalogItems({
        query: debouncedQuery,
        selectedCategories,
        inStockOnly,
        sortBy,
      });

      if (!isActive) return;
      setFilteredItems(items);
      setIsFetching(false);
    };

    void loadCatalogItems();

    return () => {
      isActive = false;
    };
  }, [debouncedQuery, selectedCategories, inStockOnly, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedQuery, selectedCategories, inStockOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const showingFrom = filteredItems.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + ITEMS_PER_PAGE, filteredItems.length);

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1).slice(
    Math.max(0, safeCurrentPage - 3),
    Math.max(0, safeCurrentPage - 3) + 5
  );

  return (
    <section className="relative overflow-hidden lp-surface-light py-14 md:py-20">
      <div className="pointer-events-none absolute left-0 top-14 h-20 w-3 bg-accent/80" />
      <div className="pointer-events-none absolute right-0 top-12 h-3 w-44 -rotate-12 bg-secondary/80" />
      <Container>
        <div className="relative z-10 grid gap-6 xl:grid-cols-[320px_1fr]">
          <aside className="space-y-6">
            <Card className="lp-card-light py-0 shadow-[0_20px_44px_-28px_hsl(var(--foreground)/0.55)]">
              <CardHeader className="px-7 pt-7">
                <CardTitle className="lp-subheading text-foreground">Popular products</CardTitle>
                <div className="mt-4 h-1.5 w-36 bg-accent/85" />
              </CardHeader>
              <CardContent className="px-7 pb-7">
                <ul className="space-y-5">
                  {topRatedItems.map((item) => (
                    <li key={item.id}>
                      <Link href={detailHref(item.slug)} className="group flex items-center gap-4">
                        <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                            quality={60}
                            loading="lazy"
                          />
                        </div>
                        <span className="text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent md:text-lg">
                          {item.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="lp-card-light py-0 shadow-[0_20px_44px_-28px_hsl(var(--foreground)/0.55)]">
              <CardHeader className="px-7 pt-7">
                <CardTitle className="lp-subheading text-foreground">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 px-7 pb-7">
                <div>
                  <h4 className="text-2xl font-semibold tracking-tight text-foreground">Product category</h4>
                  <div className="mt-5 space-y-3">
                    {visibleCategories.map((category) => {
                      const isSelected = selectedCategories.includes(category);

                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => toggleCategory(category)}
                          className="flex w-full items-center gap-3 text-left"
                        >
                          <span
                            className={cn(
                              "h-5 w-5 rounded-sm transition-colors",
                              isSelected ? "bg-accent shadow-md shadow-accent/40" : "bg-muted"
                            )}
                            aria-hidden
                          />
                          <span className="text-base text-muted-foreground md:text-lg">{category}</span>
                        </button>
                      );
                    })}
                  </div>
                  {allCategories.length > 6 ? (
                    <button
                      type="button"
                      onClick={() => setShowAllCategories((value) => !value)}
                      className="mt-5 inline-flex h-10 items-center justify-center rounded-md bg-accent px-5 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/35"
                    >
                      {showAllCategories ? "Show less" : "Show more"}
                    </button>
                  ) : null}
                </div>

                <div>
                  <h4 className="text-2xl font-semibold tracking-tight text-foreground">Availability</h4>
                  <button
                    type="button"
                    onClick={() => setInStockOnly((value) => !value)}
                    className="mt-4 flex items-center gap-3"
                  >
                    <span
                      className={cn(
                        "h-5 w-5 rounded-sm transition-colors",
                        inStockOnly ? "bg-accent shadow-md shadow-accent/40" : "bg-muted"
                      )}
                      aria-hidden
                    />
                    <span className="text-base text-muted-foreground md:text-lg">Available now</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className="space-y-8">
            <Card className="lp-card-light py-0 shadow-[0_20px_44px_-28px_hsl(var(--foreground)/0.55)]">
              <CardHeader className="px-7 pt-7">
                <CardTitle className="text-lg font-semibold text-foreground">Search catalog</CardTitle>
              </CardHeader>
              <CardContent className="px-7 pb-7">
                <div className="flex gap-3">
                  <input
                    id="catalog-search"
                    name="catalog-search"
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by product name..."
                    className="h-12 flex-1 rounded-lg bg-background px-5 text-base text-foreground shadow-[inset_0_0_0_1px_hsl(var(--foreground)/0.08)] outline-none focus:shadow-[inset_0_0_0_2px_hsl(var(--accent)/0.7)]"
                  />
                  <button
                    type="button"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/35"
                    aria-label="Search catalog"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <p className="text-base text-muted-foreground md:text-lg">
                  Showing {showingFrom}-{showingTo} of {filteredItems.length} products
                  {isFetching ? " (updating...)" : ""}
                </p>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortOption)}
                  className="h-11 min-w-[220px] rounded-lg bg-background px-4 text-base text-foreground shadow-[inset_0_0_0_1px_hsl(var(--foreground)/0.08)] outline-none"
                  aria-label="Sort catalog"
                >
                  <option value="default">Default order</option>
                  <option value="name-asc">Name A-Z</option>
                  <option value="name-desc">Name Z-A</option>
                </select>
              </div>

              <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
                {paginatedItems.map((item) => (
                  <Card
                    key={item.id}
                    className="lp-card-light py-0 shadow-[0_20px_44px_-28px_hsl(var(--foreground)/0.6)]"
                  >
                    <CardHeader className="px-5 pt-5 pb-0">
                      <Link href={detailHref(item.slug)} className="block">
                        <div className="relative h-44 w-full overflow-hidden rounded-lg">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1536px) 50vw, 33vw"
                            quality={70}
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </CardHeader>

                    <CardContent className="px-5 pt-5 pb-0">
                      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {item.category}
                      </p>
                      <Link
                        href={detailHref(item.slug)}
                        className="mt-2 block text-xl font-semibold leading-tight tracking-tight text-foreground transition-colors hover:text-accent md:text-2xl"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                        {truncateText(item.description, DESCRIPTION_MAX_CHARS)}
                      </p>
                    </CardContent>

                    <CardFooter className="mt-6 flex flex-wrap justify-start gap-3 bg-transparent px-5 pb-5 pt-0">
                      <Link
                        href={detailHref(item.slug)}
                        className="inline-flex h-12 items-center justify-center rounded-md bg-background px-6 text-sm font-semibold text-foreground shadow-md shadow-foreground/10"
                      >
                        Details
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>

              {totalPages > 1 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    disabled={safeCurrentPage === 1}
                    className="inline-flex h-10 items-center justify-center rounded-md bg-background px-4 text-sm font-semibold text-foreground shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Prev
                  </button>
                  {pageNumbers.map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={cn(
                        "inline-flex h-10 min-w-10 items-center justify-center rounded-md px-3 text-sm font-semibold shadow-sm",
                        page === safeCurrentPage
                          ? "bg-accent text-accent-foreground"
                          : "bg-background text-foreground"
                      )}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                    disabled={safeCurrentPage === totalPages}
                    className="inline-flex h-10 items-center justify-center rounded-md bg-background px-4 text-sm font-semibold text-foreground shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
