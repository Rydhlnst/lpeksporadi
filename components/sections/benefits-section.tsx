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
  return <div className="h-8 w-8 rounded-md bg-accent/85" aria-hidden />;
}

export function BenefitsSection() {
  return (
    <section className="lp-surface-light py-16 md:py-20">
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

