import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaLocationDot, FaPhone } from "react-icons/fa6";
import { Container } from "@/components/layout/container";
import { getWhatsappHref } from "@/constants/site";

const leftContacts = [
  { icon: FaFacebookF, label: "PTEksporIndonesiaAja" },
  { icon: FaLinkedinIn, label: "pt-ekspor-indonesia-aja" },
  { icon: FaInstagram, label: "eksporin.aja" },
  { icon: FaEnvelope, label: "eksporinaja@gmail.com", href: "mailto:eksporinaja@gmail.com" },
];

const rightContacts = [
  { icon: FaLocationDot, label: "Pepedan, Tegal Regency, Central Java - Indonesia" },
  {
    icon: FaPhone,
    label: "+62 899-6190-207 (Mrs. Ulya) - FMCG",
    href: getWhatsappHref("Hello Mrs. Ulya, I need FMCG export consultation."),
  },
  {
    icon: FaPhone,
    label: "+62 838-5767-5080 (Mrs. Sherly) - Agriculture",
    href: getWhatsappHref("Hello Mrs. Sherly, I need agriculture export consultation."),
  },
  {
    icon: FaPhone,
    label: "+62 851-9004-4750 (Mrs. Putri) - Seafood",
    href: getWhatsappHref("Hello Mrs. Putri, I need seafood export consultation."),
  },
];

export function ContactSection() {
  return (
    <section className="relative isolate overflow-hidden lp-surface-light py-16 md:py-24">
      <div className="pointer-events-none absolute left-0 top-16 h-20 w-3 bg-accent/85" />
      <div className="pointer-events-none absolute right-0 top-12 h-3 w-36 -rotate-8 bg-secondary/80" />
      <Container>
        <h1 className="lp-section-title text-foreground">Let&apos;s Chat</h1>
        <p className="mt-6 max-w-4xl lp-body text-muted-foreground">
          Get in touch with us to discuss your export needs and how we can support your business
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <ul className="space-y-7">
            {leftContacts.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <div className="group flex items-center gap-5">
                    <Icon className="h-8 w-8 text-accent" />
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent md:text-2xl"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                        {item.label}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <ul className="space-y-7">
            {rightContacts.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <div className="group flex items-start gap-5">
                    <Icon className="mt-1 h-8 w-8 text-accent" />
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xl font-semibold leading-snug tracking-tight text-foreground transition-colors hover:text-accent md:text-2xl"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span className="text-xl font-semibold leading-snug tracking-tight text-foreground md:text-2xl">
                        {item.label}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
