import { Container } from "@/components/layout/container";

const services = [
  {
    title: "Quality Products",
    description:
      "We provide high-quality products selected with strict standards to ensure customer satisfaction.",
  },
  {
    title: "Safe Shipment",
    description:
      "Your goods are shipped safely and securely, ensuring they arrive in perfect condition.",
  },
  {
    title: "Comfortable Service",
    description:
      "We offer friendly and comfortable service, with quick support for all your needs.",
  },
];

export function ServicesSection() {
  return (
    <section className="relative isolate overflow-hidden lp-surface-soft py-16 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-0 top-12 h-16 w-16 bg-secondary/20" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-3 w-44 -rotate-8 bg-accent/58" />
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="lp-section-title text-foreground">Our Services</h2>
          <div className="lp-accent-bar mx-auto mt-6 w-72" />
          <p className="mt-10 lp-body-lg text-muted-foreground">
            Provides complete export solutions for Indonesian producers, helping local businesses
            reach global markets with trusted and efficient services
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="lp-card-light p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <h3 className="lp-subheading text-foreground">{service.title}</h3>
              <p className="mt-5 lp-body text-muted-foreground">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
