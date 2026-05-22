import { BenefitCard } from "@/components/cards/benefit-card";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";

const benefits = [
  {
    title: "Export-grade product quality",
    description:
      "Every product is sourced with strict quality standards to meet international buyer expectations.",
  },
  {
    title: "Secure and efficient shipment handling",
    description:
      "Reliable export logistics with clear documentation and secure shipment processes.",
  },
  {
    title: "Responsive and professional support",
    description:
      "Our team responds quickly to product questions, planning, and export coordination needs.",
  },
  {
    title: "Strong partnerships with local producers",
    description:
      "We collaborate directly with trusted Indonesian producers to maintain consistency and supply reliability.",
  },
];

function SquareIcon() {
  return (
    <div className="relative h-9 w-9 rotate-45 rounded-sm bg-accent/95 shadow-md shadow-accent/45" aria-hidden>
      <div className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 bg-secondary/95" />
    </div>
  );
}

export function BenefitsSection() {
  return (
    <section className="relative isolate overflow-hidden lp-surface-light py-16 md:py-20">
      <div className="pointer-events-none absolute left-0 top-16 h-14 w-24 bg-accent/18" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-20 w-14 bg-secondary/20" />
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Global Buyers Work With PT  Exporindo Agro Lestari"
          description="Our export operations are built on quality, reliability, and long-term partnerships."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <BenefitCard
              key={benefit.title}
              title={benefit.title}
              description={benefit.description}
              icon={<SquareIcon />}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

