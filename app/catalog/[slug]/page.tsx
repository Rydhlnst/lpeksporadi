import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { getCatalogItemBySlug } from "@/constants/catalog";

type CatalogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

function detailMessage(productName: string) {
  return `Hi, i wanna ask about ${productName}`;
}

export async function generateMetadata({ params }: CatalogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCatalogItemBySlug(slug);

  if (!item) {
    return {
      title: "Product Not Found | PT Exporindo Agro Lestari",
    };
  }

  return {
    title: `${item.name} | PT Exporindo Agro Lestari`,
    description: item.description,
  };
}

export default async function CatalogDetailPage({ params }: CatalogDetailPageProps) {
  const { slug } = await params;
  const item = getCatalogItemBySlug(slug);
  const whatsappNumber = "6285815187868";

  if (!item) {
    notFound();
  }

  const overviewRows = item.detail.overviewRows.filter(
    (row) => row.attribute.trim().length > 0 && row.detail.trim().length > 0
  );
  const packagingRows = (item.detail.packagingRows ?? []).filter(
    (row) => row.attribute.trim().length > 0 && row.detail.trim().length > 0
  );
  const keyBenefits = item.detail.benefits
    .map((benefit) => benefit.trim())
    .filter((benefit) => benefit.length > 0);

  return (
    <section className="relative isolate overflow-hidden lp-surface-light py-14 md:py-20">
      <div className="pointer-events-none absolute left-0 top-14 h-16 w-3 bg-accent/82" />
      <div className="pointer-events-none absolute right-0 top-10 h-3 w-40 -rotate-8 bg-secondary/82" />
      <Container>
        <div className="space-y-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{item.category}</p>
            <h1 className="lp-section-title text-foreground">{item.name}</h1>
            <p className="max-w-4xl lp-body text-muted-foreground">{item.detail.shortIntro}</p>
            {item.detail.isFallback ? (
              <p className="text-sm font-medium text-accent">
                Detailed technical sheet available on request.
              </p>
            ) : null}
          </div>

          <article className="lp-card-light overflow-hidden">
            <div className="border-b border-border/70 px-6 py-4 md:px-8">
              <h2 className="text-xl font-semibold text-foreground">Product Overview</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-sm md:text-base">
                <tbody>
                  {overviewRows.map((row) => (
                    <tr key={row.attribute} className="border-b border-border/60">
                      <th className="w-[34%] bg-muted/30 px-6 py-4 text-left font-semibold text-foreground md:px-8">
                        {row.attribute}
                      </th>
                      <td className="px-6 py-4 text-muted-foreground md:px-8">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {packagingRows.length ? (
            <article className="lp-card-light overflow-hidden">
              <div className="border-b border-border/70 px-6 py-4 md:px-8">
                <h2 className="text-xl font-semibold text-foreground">Packaging &amp; Shipping</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm md:text-base">
                  <tbody>
                    {packagingRows.map((row) => (
                      <tr key={row.attribute} className="border-b border-border/60">
                        <th className="w-[34%] bg-muted/30 px-6 py-4 text-left font-semibold text-foreground md:px-8">
                          {row.attribute}
                        </th>
                        <td className="px-6 py-4 text-muted-foreground md:px-8">{row.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          ) : null}

          <article className="lp-card-light p-6 md:p-8">
            <h2 className="text-xl font-semibold text-foreground">Product Description</h2>
            <p className="mt-4 lp-body text-muted-foreground">{item.detail.description}</p>
          </article>

          {keyBenefits.length ? (
            <article className="lp-card-light p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground">Key Benefits</h2>
              <ul className="mt-4 space-y-3">
                {keyBenefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-muted-foreground">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span className="lp-body">{benefit}</span>
                  </li>
                ))}
              </ul>
            </article>
          ) : null}

          <article className="lp-card-light p-6 md:p-8">
            <h2 className="text-xl font-semibold text-foreground">Storage Recommendation</h2>
            <p className="mt-4 lp-body text-muted-foreground">{item.detail.storageRecommendation}</p>
          </article>

          <div className="flex flex-wrap gap-4">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(detailMessage(item.name))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="lp-btn-freight-primary inline-flex h-12 items-center justify-center px-6 text-sm font-semibold"
            >
              WhatsApp Now
            </a>
            <Link
              href="/catalog"
              className="inline-flex h-12 items-center justify-center rounded-md bg-muted px-6 text-sm font-semibold text-foreground"
            >
              Back to Catalog
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
