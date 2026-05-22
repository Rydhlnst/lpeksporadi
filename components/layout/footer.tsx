import Image from "next/image";
import { FaEnvelope, FaGlobe, FaLocationDot, FaPhone } from "react-icons/fa6";
import { Container } from "@/components/layout/container";
import { contactInfo } from "@/constants/contact";
import { siteConfig } from "@/constants/site";

export function Footer() {
  const locationDetail = siteConfig.locationDetail;

  return (
    <footer className="bg-background text-foreground">
      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.3fr]">
          <div>
            <div className="relative h-36 w-36 md:h-44 md:w-44">
              <Image
                src="/images/logo-exporindo.png"
                alt="Exporindo Agro logo"
                fill
                className="object-contain"
                sizes="(min-width: 768px) 176px, 144px"
              />
            </div>

            <p className="mt-7 lp-subheading text-foreground">{siteConfig.name}</p>
            <p className="mt-5 lp-body text-foreground/75">{siteConfig.description}</p>
            <div className="mt-5 space-y-1 text-sm text-foreground/75 md:text-base">
              {contactInfo.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div>
            <p className="max-w-5xl lp-body text-foreground/75">
              We work to build long-term export partnerships by combining selected products,
              reliable handling, and clear communication for global buyers.
            </p>

            <div className="mt-10 grid gap-12 md:grid-cols-2">
              <div>
                <p className="lp-subheading text-foreground">Contact Information</p>
                <ul className="mt-7 space-y-5">
                  <li className="flex items-center gap-4 lp-body">
                    <FaGlobe className="h-5 w-5 text-accent md:h-6 md:w-6" />
                    <a
                      href={contactInfo.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-foreground hover:text-accent"
                    >
                      {contactInfo.websiteLabel}
                    </a>
                  </li>
                  <li className="flex items-center gap-4 lp-body">
                    <FaEnvelope className="h-5 w-5 text-accent md:h-6 md:w-6" />
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="font-semibold text-foreground hover:text-accent"
                    >
                      {contactInfo.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-4 lp-body">
                    <FaPhone className="h-5 w-5 text-accent md:h-6 md:w-6" />
                    <a href={`tel:${contactInfo.phone}`} className="font-semibold text-foreground hover:text-accent">
                      +62 858-1518-7868
                    </a>
                  </li>
                  <li className="lp-body text-foreground/75">Business hours: {contactInfo.businessHours}</li>
                </ul>
              </div>

              <div>
                <p className="lp-subheading text-foreground">Location Detail</p>
                <ul className="mt-7 space-y-5">
                  <li className="flex items-center gap-4 lp-body">
                    <FaLocationDot className="h-5 w-5 text-accent md:h-6 md:w-6" />
                    <span className="font-semibold text-foreground">{locationDetail.street}</span>
                  </li>
                  <li className="lp-body text-foreground/75">RT / RW: {locationDetail.rtRw}</li>
                  <li className="lp-body text-foreground/75">
                    {locationDetail.village}, {locationDetail.district}, {locationDetail.regency}
                  </li>
                  <li className="lp-body text-foreground/75">
                    {locationDetail.province}, {locationDetail.country} {locationDetail.postalCode}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-sm text-foreground/65 md:text-base">
          (c) {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
