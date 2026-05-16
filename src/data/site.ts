export const siteConfig = {
  name: "Haisyam Design Portfolio",
  shortName: "Haisyam Portfolio",
  title: "Portfolio Desain Poster dan Konten Visual",
  description:
    "Portfolio desain berisi kumpulan poster, publikasi acara, dan konten visual karya Haisyam untuk kebutuhan organisasi, event, dan media sosial.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "id_ID",
  creatorName: "Muhamad Haisyam Khairizmi",
  instagramUrl: "https://instagram.com/mhmdkhrzmi",
  instagramHandle: "@mhmdkhrzmi",
  whatsappUrl: "https://wa.me/6285382941480",
  emailAddress: "muhamadhaisyamkhairizmi@gmail.com",
  emailUrl: "mailto:muhamadhaisyamkhairizmi@gmail.com",
  keywords: [
    "portfolio desain",
    "portfolio poster",
    "desain poster event",
    "desain publikasi kampus",
    "desain konten instagram",
    "jasa desain poster",
    "haisyam portfolio",
    "desain feed bem",
    "poster organisasi",
    "visual content designer",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
