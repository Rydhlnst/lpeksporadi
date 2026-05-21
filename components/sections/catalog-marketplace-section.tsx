"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Container } from "@/components/layout/container";
import { catalogItems } from "@/constants/catalog";
import { getWhatsappHref } from "@/constants/site";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type SortOption = "default" | "name-asc" | "name-desc";

const allCategories = Array.from(new Set(catalogItems.map((item) => item.category)));
const topRatedItems = catalogItems.slice(0, 5);

function detailMessage(productName: string) {
  return `Hello, I want to ask product details for ${productName}.`;
}

function orderMessage(productName: string) {
  return `Hello, I want to place an order for ${productName}. Please share MOQ, price, and shipping details.`;
}

export function CatalogMarketplaceSection() {
  const [query, setQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(true);
  const [sortBy, setSortBy] = useState<SortOption>("default");

  const visibleCategories = showAllCategories ? allCategories : allCategories.slice(0, 6);

  const filteredItems = useMemo(() => {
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
  }, [query, selectedCategories, inStockOnly, sortBy]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((value) => value !== category) : [...prev, category]
    );
  };

  return (
    <section className="relative overflow-hidden lp-surface-light py-14 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,hsl(var(--accent)/0.12),transparent_42%),radial-gradient(circle_at_90%_30%,hsl(var(--primary)/0.08),transparent_40%)]" />
      <Container>
        <div className="relative z-10 grid gap-6 xl:grid-cols-[320px_1fr]">
          <aside className="space-y-6">
            <Card className="lp-card-light rounded-[2rem] py-0 shadow-[0_24px_70px_-52px_hsl(var(--foreground)/0.6)]">
              <CardHeader className="px-7 pt-7">
                <CardTitle className="lp-subheading text-foreground">Top rated products</CardTitle>
                <div className="mt-4 h-1.5 w-36 rounded-full bg-accent/85" />
              </CardHeader>
              <CardContent className="px-7 pb-7">
                <ul className="space-y-5">
                  {topRatedItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={getWhatsappHref(detailMessage(item.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4"
                      >
                        <Skeleton className="h-12 w-12 rounded-xl bg-muted/70" />
                        <span className="text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent md:text-lg">
                          {item.name}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="lp-card-light rounded-[2rem] py-0 shadow-[0_24px_70px_-52px_hsl(var(--foreground)/0.6)]">
              <CardHeader className="px-7 pt-7">
                <CardTitle className="lp-subheading text-foreground">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 px-7 pb-7">
                <div>
                  <h4 className="text-2xl font-semibold tracking-tight text-foreground">Category</h4>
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
                              "h-5 w-5 rounded-full transition-colors",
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
                      className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/35"
                    >
                      {showAllCategories ? "Show less" : "Show more..."}
                    </button>
                  ) : null}
                </div>

                <div>
                  <h4 className="text-2xl font-semibold tracking-tight text-foreground">Status</h4>
                  <button
                    type="button"
                    onClick={() => setInStockOnly((value) => !value)}
                    className="mt-4 flex items-center gap-3"
                  >
                    <span
                      className={cn(
                        "h-5 w-5 rounded-full transition-colors",
                        inStockOnly ? "bg-accent shadow-md shadow-accent/40" : "bg-muted"
                      )}
                      aria-hidden
                    />
                    <span className="text-base text-muted-foreground md:text-lg">In stock</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </aside>

          <div className="space-y-8">
            <Card className="lp-card-light rounded-[2rem] py-0 shadow-[0_24px_70px_-52px_hsl(var(--foreground)/0.6)]">
              <CardHeader className="px-7 pt-7">
                <CardTitle className="text-lg font-semibold text-foreground">Search</CardTitle>
              </CardHeader>
              <CardContent className="px-7 pb-7">
                <div className="flex gap-3">
                  <input
                    id="catalog-search"
                    name="catalog-search"
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search products..."
                    className="h-12 flex-1 rounded-2xl bg-background px-5 text-base text-foreground shadow-[inset_0_0_0_1px_hsl(var(--foreground)/0.08)] outline-none focus:shadow-[inset_0_0_0_2px_hsl(var(--accent)/0.7)]"
                  />
                  <button
                    type="button"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/35"
                    aria-label="Search products"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <p className="text-base text-muted-foreground md:text-lg">
                  Showing {filteredItems.length} of {catalogItems.length} results
                </p>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortOption)}
                  className="h-11 min-w-[220px] rounded-2xl bg-background px-4 text-base text-foreground shadow-[inset_0_0_0_1px_hsl(var(--foreground)/0.08)] outline-none"
                  aria-label="Sort products"
                >
                  <option value="default">Default sorting</option>
                  <option value="name-asc">Name A - Z</option>
                  <option value="name-desc">Name Z - A</option>
                </select>
              </div>

              <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
                {filteredItems.map((item) => (
                  <Card
                    key={item.id}
                    className="lp-card-light rounded-[2rem] py-0 shadow-[0_24px_70px_-52px_hsl(var(--foreground)/0.65)]"
                  >
                    <CardHeader className="px-5 pt-5 pb-0">
                      <a
                        href={getWhatsappHref(detailMessage(item.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Skeleton className="h-44 w-full rounded-2xl bg-muted/70" />
                      </a>
                    </CardHeader>

                    <CardContent className="px-5 pt-5 pb-0">
                      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {item.category}
                      </p>
                      <a
                        href={getWhatsappHref(detailMessage(item.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 block text-xl font-semibold leading-tight tracking-tight text-foreground transition-colors hover:text-accent md:text-2xl"
                      >
                        {item.name}
                      </a>
                      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>

                    <CardFooter className="mt-6 flex flex-wrap justify-start gap-3 bg-transparent px-5 pb-5 pt-0">
                      <a
                        href={getWhatsappHref(detailMessage(item.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center justify-center rounded-full bg-background px-6 text-sm font-semibold text-foreground shadow-md shadow-foreground/10"
                      >
                        Ask Details
                      </a>
                      <a
                        href={getWhatsappHref(orderMessage(item.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lp-btn-freight-primary inline-flex h-12 items-center justify-center px-6 text-sm font-semibold"
                      >
                        Order via WhatsApp
                      </a>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
