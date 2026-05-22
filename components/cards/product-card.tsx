import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

export type ProductCardProps = {
  name: string;
  description: string;
  price?: string;
  image: string;
  category?: string;
  whatsappHref?: string;
};

export function ProductCard({
  name,
  description,
  price,
  category,
  whatsappHref,
}: ProductCardProps) {
  return (
    <article className="lp-card-light flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <Skeleton className="h-52 w-full rounded-none" />
      <div className="flex flex-1 flex-col p-6">
        {category ? (
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {category}
          </p>
        ) : null}
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">{name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
        {price ? <p className="mt-4 text-sm font-semibold text-foreground">{price}</p> : null}

        <div className="mt-6 flex gap-3">
          <Link
            href="/catalog"
            className="inline-flex h-10 items-center justify-center rounded-md bg-background px-5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted/60"
          >
            View Catalog
          </Link>
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="lp-btn-freight-primary inline-flex h-10 items-center justify-center px-5 text-sm font-medium"
            >
              Ask Product
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
