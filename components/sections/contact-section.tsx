import type { ComponentType } from "react";
import { FaEnvelope, FaGlobe, FaLocationDot, FaPhone } from "react-icons/fa6";
import { Container } from "@/components/layout/container";
import { contactInfo } from "@/constants/contact";
import { getWhatsappHref, siteConfig } from "@/constants/site";

type ContactItem = {
  icon: ComponentType<{ className?: string }>;
  label: string;
  href?: string;
  external?: boolean;
};

const leftContacts: ContactItem[] = [
  {
    icon: FaGlobe,
    label: contactInfo.websiteLabel,
    href: contactInfo.website,
    external: true,
  },
  { icon: FaEnvelope, label: contactInfo.email, href: `mailto:${contactInfo.email}` },
  {
    icon: FaPhone,
    label: "+62 858-1518-7868 (Sales Marketing)",
    href: getWhatsappHref(
      "Hello, I want to discuss product availability and export requirements with PT Exporindo Agro Lestari."
    ),
    external: true,
  },
  { icon: FaPhone, label: contactInfo.businessHours },
];

const rightContacts: ContactItem[] = [
  { icon: FaLocationDot, label: siteConfig.addressLines[0] },
  { icon: FaLocationDot, label: siteConfig.addressLines[1] },
  { icon: FaLocationDot, label: siteConfig.addressLines[2] },
  { icon: FaLocationDot, label: siteConfig.addressLines[3] },
];

export function ContactSection() {
  return (
    <section className="relative isolate overflow-hidden lp-surface-light py-16 md:py-24">
      <div className="pointer-events-none absolute left-0 top-16 h-20 w-3 bg-accent/85" />
      <div className="pointer-events-none absolute right-0 top-12 h-3 w-36 -rotate-8 bg-secondary/80" />
      <Container>
        <h1 className="lp-section-title text-foreground">Contact PT Exporindo Agro Lestari</h1>
        <p className="mt-6 max-w-4xl lp-body text-muted-foreground">
          Looking for reliable Indonesian agro products for your business? Contact our team to
          discuss product availability, export requirements, and partnership opportunities.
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
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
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
