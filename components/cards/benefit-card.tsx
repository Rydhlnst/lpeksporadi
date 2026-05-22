import type { ReactNode } from "react";

export type BenefitCardProps = {
  title: string;
  description: string;
  icon?: ReactNode;
};

export function BenefitCard({ title, description, icon }: BenefitCardProps) {
  return (
    <article className="lp-card-light p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-muted/60">
      <div className="mb-4 text-accent">{icon}</div>
      <h3 className="text-xl font-semibold tracking-tight text-foreground">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </article>
  );
}
