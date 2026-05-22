import { Container } from "@/components/layout/container";

const trustPoints = [
  {
    title: "Quality First",
    description:
      "Quality checks are applied from sourcing, preparation, and packaging to final shipment readiness.",
  },
  {
    title: "Integrity in Communication",
    description:
      "Every inquiry is handled with clear information about product status, requirements, and export process steps.",
  },
  {
    title: "Responsible Operations",
    description:
      "We support responsible export practices by linking Indonesian local products to global market opportunities.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative isolate overflow-hidden lp-surface-light py-16 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-0 top-10 h-16 w-16 bg-secondary/20" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-3 w-44 -rotate-7 bg-accent/62" />
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="lp-section-title text-foreground">How We Build Trust</h2>
          <div className="lp-accent-bar mx-auto mt-6 w-56" />
          <p className="mt-10 lp-body-lg text-muted-foreground">
            PT Exporindo Agro Lestari focuses on consistent quality, integrity, and responsible
            export execution in every partnership.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {trustPoints.map((item) => (
            <article
              key={item.title}
              className="lp-card-light p-7 text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Trust Point</p>
              <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">{item.title}</p>
              <p className="mt-6 lp-body text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
