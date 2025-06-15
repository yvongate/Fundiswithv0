import type { Metadata } from "next";
import OffresClientPage from "./OffresClientPage";

export const metadata: Metadata = {
  title: "Nos Offres | Fundis - Création de site & SEO Abidjan",
  description:
    "Explorez les offres de Fundis : création de site vitrine, référencement SEO et accompagnement digital. Idéal pour les entreprises en Côte d'Ivoire.",
  alternates: {
    canonical: "/offres",
    languages: {
      "fr-FR": "/offres",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://fundis.fr/offres",
    title: "Nos Offres | Fundis - Création de site & SEO Abidjan",
    description:
      "Solutions web sur-mesure pour les entreprises : création de site internet, SEO local et accompagnement digital en Côte d'Ivoire.",
    siteName: "Fundis",
    images: [
      {
        url: "/images/fundis-offers-og.jpg",
        width: 1200,
        height: 630,
        alt: "Nos offres Fundis - Création de site & SEO Abidjan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nos Offres | Fundis - Création de site & SEO Abidjan",
    description:
      "Des offres adaptées à vos objectifs : création de site, SEO local, stratégie digitale à Abidjan et en Afrique de l’Ouest.",
    images: ["/images/fundis-offers-twitter.jpg"],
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
  category: "Offres digitales & SEO",
};

export default function OffresPage() {
  return <OffresClientPage />;
}
