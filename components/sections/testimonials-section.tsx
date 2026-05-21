import { Container } from "@/components/layout/container";

const testimonials = [
  {
    quote:
      "Great service and excellent product quality. The labeling and packing meet export standards. Highly recommended!",
    country: "Bangladesh",
  },
  {
    quote:
      "The quality is fresh and consistent. Packaging is secure, and delivery is always on time. We're happy to keep ordering from you.",
    country: "Maldives",
  },
  {
    quote:
      "Very satisfied with the product freshness and cold chain handling. Shipment arrived perfect definitely a trusted supplier!",
    country: "Vietnam",
  },
];

export function TestimonialsSection() {
  return (
    <section className="lp-surface-light py-16 md:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="lp-section-title text-foreground">Testimonials</h2>
          <div className="lp-accent-bar mx-auto mt-6 w-56" />
          <p className="mt-10 lp-body-lg text-muted-foreground">
            Hear what our global partners and clients say about the quality of our products and
            services. Their trust drives us to deliver excellence in every shipment
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.country} className="lp-card-light p-7 text-center">
              <p className="text-3xl leading-none text-accent">&ldquo;</p>
              <p className="mt-6 lp-body text-muted-foreground">
                {item.quote}
              </p>
              <p className="mt-8 text-2xl font-semibold tracking-tight text-foreground">{item.country}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
