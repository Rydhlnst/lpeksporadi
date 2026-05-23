import Link from "next/link";
import Image from "next/image";

export type ProductCardProps = {
  slug?: string;
  name: string;
  description: string;
  price?: string;
  image: string;
  category?: string;
  whatsappHref?: string;
};

const DESCRIPTION_MAX_CHARS = 140;

function truncateText(text: string, maxChars: number) {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxChars) return normalized;
  return `${normalized.slice(0, maxChars).trimEnd()}...`;
}

export function ProductCard({
  slug,
  name,
  description,
  price,
  category,
  image,
}: ProductCardProps) {
  const detailHref = slug ? `/catalog/${slug}` : "/catalog";
  const shortDescription = truncateText(description, DESCRIPTION_MAX_CHARS);

  return (
    <article className="lp-card-light flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div className="relative h-64 w-full overflow-hidden ">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover p-4"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={70}
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {category ? (
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {category}
          </p>
        ) : null}
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">{name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{shortDescription}</p>
        {price ? <p className="mt-4 text-sm font-semibold text-foreground">{price}</p> : null}

        <div className="mt-6 flex gap-3">
          <Link
            href={detailHref}
            className="inline-flex h-10 items-center justify-center rounded-md bg-background px-5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted/60"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
