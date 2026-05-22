export const siteConfig = {
  name: "PT Exporindo Agro Lestari",
  description:
    "Exporting quality Indonesian agricultural, marine, and natural-based products to international markets.",
  website: "https://www.exporindoagro.com",
  websiteLabel: "www.exporindoagro.com",
  email: "Exporindoa@gmail.com",
  phone: "0858-1518-7868",
  whatsapp: "6285815187868",
  fullAddress:
    "Dusun Ngingas, RT 014 / RW 003, Desa Simpang, Kecamatan Prambon, Kabupaten Sidoarjo, Jawa Timur, Indonesia 61264",
  addressLines: [
    "Dusun Ngingas, RT 014 / RW 003",
    "Desa Simpang, Kecamatan Prambon",
    "Kabupaten Sidoarjo, Jawa Timur",
    "Indonesia, 61264",
  ],
  locationDetail: {
    street: "Dusun Ngingas",
    rtRw: "RT 014 / RW 003",
    village: "Simpang",
    district: "Prambon",
    regency: "Sidoarjo",
    postalCode: "61264",
    province: "Jawa Timur",
    country: "Indonesia",
  },
} as const;

export function getWhatsappHref(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.whatsapp}${text}`;
}

