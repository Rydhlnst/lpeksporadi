import { siteConfig } from "@/constants/site";

export const contactInfo = {
  phone: siteConfig.phone,
  whatsapp: siteConfig.whatsapp,
  email: siteConfig.email,
  website: siteConfig.website,
  websiteLabel: siteConfig.websiteLabel,
  address: siteConfig.fullAddress,
  addressLines: siteConfig.addressLines,
  businessHours: "Monday - Saturday, 09:00 - 17:00 WIB",
} as const;
