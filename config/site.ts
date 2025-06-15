export const siteConfig = {
  name: "Fundis",
  url: "https://fundis.agency",
  whatsappNumber: "+2250143329517",
  whatsappMessage: "Bonjour, je souhaite discuter de mon projet web avec Fundis !",
  navLinks: [
    { name: "ACCUEIL", href: "/" },
    { name: "RÉALISATIONS", href: "/#realisations" },
    { name: "OFFRES", href: "/offres" },
    { name: "BLOG", href: "/blog" },
  ],
  portfolioItems: [
    {
      id: 1,
      siteName: "SITC",
      companyLogo: {
        src: "/images/logositc.png",
        alt: "Logo SITC",
        width: 200,
        height: 50,
      },
      screenshot: "/images/mock.png",
      description:
        "SITC est une entreprise industrielle spécialisée dans la fabrication sur mesure de produits en caoutchouc, ainsi que dans la réparation et l'entretien de bandes transporteuses.",
      clientName: "Directrice Générale SITC",
      clientAvatar: {
        src: "/images/tata.jpg",
        alt: "Photo de Directrice Générale SITC",
        width: 50,
        height: 50,
      },
      testimonial:
        "Je suis extrêmement satisfaite du résultat. Le site s'intègre parfaitement dans ma stratégie d'acquisition et reflète avec précision notre expertise industrielle.",
      category: "Création de site web, Création de site internet, Création de site vitrine Abidjan",
    },
    {
      id: 2,
      siteName: "VOTRE PROJET",
      companyLogo: {
        src: "/images/logosansarriere.png",
        alt: "Logo Fundis",
        width: 200,
        height: 50,
      },
      screenshot: "/images/mock2.png",
      description:
        "Notre prochain projet client, c'est VOUS ! Nous créons votre sites web sur mesure. Votre succès digital commence ici, avec une stratégie personnalisée et un design qui vous ressemble.",
      clientName: "Votre Entreprise",
      clientAvatar: {
        src: "/images/logosansarriere.png",
        alt: "Votre logo ici",
        width: 50,
        height: 50,
      },
      testimonial:
        "Fundis va transformer votre présence en ligne ! ",
      category: "Agence SEO Abidjan,Agence digital Abidjan, Agence web",
    },
  ],
}
