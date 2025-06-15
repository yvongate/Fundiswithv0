import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | SEO, Site Web & Digital à Abidjan – Fundis",
  description:
    "Explorez les meilleures pratiques en création de site web, référencement (SEO) et marketing digital. Nos articles vous aident à gagner en visibilité sur Google depuis Abidjan.",
  keywords: [
    "blog digital Abidjan",
    "création site web Abidjan",
    "agence SEO Abidjan",
    "conseils SEO",
    "marketing digital Côte d'Ivoire",
    "visibilité en ligne",
    "référencement local Abidjan",
    "site vitrine",
    "blog agence web",
  ],
  alternates: {
    canonical: "/blog",
    languages: {
      "fr-FR": "/blog",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://fundis.agency/blog",
    title: "Blog Digital Abidjan | SEO & Création Site Web – Fundis",
    description:
      "Découvrez nos conseils d'experts en SEO, site vitrine et marketing digital. Pour une présence en ligne qui génère des résultats à Abidjan et en Afrique de l’Ouest.",
    siteName: "Fundis",
    images: [
      {
        url: "/images/fundis-blog-og.jpg",
        width: 1200,
        height: 630,
        alt: "Fundis Blog – Conseils SEO et Web",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog Fundis | SEO & Web à Abidjan",
    description:
      "Conseils et ressources pour améliorer votre visibilité sur le web avec le SEO et la création de sites professionnels à Abidjan.",
    images: ["/images/fundis-blog-og.jpg"],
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
  category: "Blog SEO & Web Abidjan",
};
