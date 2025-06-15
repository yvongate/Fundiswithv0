export const siteConfig = {
  name: "Fundis",
  url: "https://fundis.ci",
  description:
    "Agence web à Abidjan spécialisée dans la création de sites web professionnels et le référencement SEO",
  whatsappNumber: "+2250709854321",
  whatsappMessage:
    "Bonjour, je souhaite discuter de mon projet web avec Fundis.",
  navLinks: [
    {
      name: "Accueil",
      href: "/",
    },
    {
      name: "Nos offres",
      href: "/offres",
    },
    {
      name: "Blog",
      href: "/blog",
    },
    {
      name: "Ressources",
      href: "/ressources",
    },
  ],
  portfolioItems: [
    {
      id: 1,
      title: "SITC - Site Corporate",
      description: "Site web corporate pour une entreprise de transport",
      image: "/images/mock.png",
      url: "https://sitc-ci.com",
      category: "Corporate",
    },
    {
      id: 2,
      title: "E-commerce Platform",
      description: "Plateforme e-commerce moderne et responsive",
      image: "/images/mock2.png",
      url: "#",
      category: "E-commerce",
    },
  ],
};

export type SiteConfig = typeof siteConfig;
