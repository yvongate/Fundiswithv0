import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales | Fundis - Agence Web & SEO",
  description:
    "Mentions légales de Fundis : informations sur l’éditeur, l’hébergement, la protection des données personnelles et les cookies.",
  alternates: {
    canonical: "/mentions-legales",
    languages: {
      "fr-FR": "/mentions-legales",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://fundis.fr/mentions-legales",
    title: "Mentions Légales | Fundis - Agence Web & SEO",
    description:
      "Consultez les mentions légales officielles de Fundis : éditeur du site, hébergeur, RGPD, cookies.",
    siteName: "Fundis",
    images: [
      {
        url: "/images/fundis-legal-og.jpg",
        width: 1200,
        height: 630,
        alt: "Mentions légales de Fundis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mentions Légales | Fundis - Agence Web & SEO",
    description:
      "Consultez les informations légales officielles de Fundis, votre partenaire en création de site web et référencement.",
    images: ["/images/fundis-legal-twitter.jpg"],
    creator: "@fundis",
    site: "@fundis",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Mentions Légales",
};
