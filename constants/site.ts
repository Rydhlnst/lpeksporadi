export const siteConfig = {
  name: "PT  Exporindo Agro Lestari",
  description:
    "Trusted Indonesian export company for premium agricultural, FMCG, and seafood products.",
  phone: "0858-1518-7868",
  whatsapp: "6285815187868",
} as const;

export function getWhatsappHref(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.whatsapp}${text}`;
}

