"use client"

import { Badge } from "@/components/ui/badge"
import {
  Search,
  Palette,
  Code,
  Calendar,
  Target,
  TrendingUp,
  Globe,
  BarChart3,
  Users,
  Zap,
  MessageCircle,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { MobileMenu } from "@/components/client-components/mobile-menu"
import { OfferCard } from "@/components/client-components/offer-card"
import { MotionFadeUp } from "@/components/client-components/motion-wrapper"
import Image from "next/image"

// Types
// Fonction pour obtenir l'icône par nom
const getIconByName = (iconName: string): LucideIcon => {
  const icons: { [key: string]: LucideIcon } = {
    Search,
    Palette,
    Code,
    Calendar,
    Target,
    TrendingUp,
    Globe,
    BarChart3,
    Users,
    Zap,
    MessageCircle,
  }
  return icons[iconName] || Globe
}

// Offres avec icônes en string pour éviter l'erreur de sérialisation
const offers = [
  {
    id: "site-vitrine",
    title: "Création de site vitrine professionnel",
    subtitle: "Votre présence digitale premium",
    description:
      "Un site internet clair, rapide et élégant qui montre votre activité, rassure vos clients et vous aide à générer des opportunités.",
    price: "À partir de 150.000fcfa",
    duration: "20 jours",
    iconName: "Globe",
    color: "from-blue-500 to-cyan-500",
    bgColor: "from-blue-50 to-cyan-50",
    phases: [
      {
        title: "Phase de recherche & stratégie",
        iconName: "Search",
        items: [
          "Analyse de vos concurrents : on étudie votre secteur",
          "Copywriting : on rédige des textes convaincants qui parlent à vos clients",
          "Définition des objectifs : quel message transmettre, à qui, et pourquoi ?",
        ],
      },
      {
        title: "Design sur mesure",
        iconName: "Palette",
        items: [
          "Étude de votre image de marque (couleurs, logo, style visuel)",
          "Création d'un style graphique moderne et professionnel",
          "Organisation claire du contenu (arborescence) pour guider vos visiteurs facilement",
        ],
      },
      {
        title: "Développement & performance",
        iconName: "Code",
        items: [
          "Site rapide et bien structuré pour offrir une excellente expérience",
          "Optimisation SEO dès la création : Google comprendra tout de suite votre site",
          "Intégration d'outils de suivi (Google Analytics, formulaire de contact, etc.)",
        ],
      },
      {
        title: "Gestion de projet transparente",
        iconName: "Calendar",
        items: ["Vous suivez l'avancement en temps réel ", "Site livré en 20 jours maximum après validation du design"],
      },
    ],
    benefits: [
      "Site web clair et rapide",
      "Adapté à votre activité",
      "Rassure vos prospects",
      "Reflète votre professionnalisme",
    ],
    features: ["Design responsive", "SEO optimisé", "Design professionnel", "Mise en ligne rapide"],
  },
  {
    id: "seo",
    title: "Référencement web (SEO)",
    subtitle: "Dominez Google dans votre secteur",
    description:
      "Faire en sorte que votre site apparaisse parmi les premiers résultats sur Google quand vos clients recherchent vos services.",
    price: "À partir de 25.000fcfa/mois",
    duration: "Engagement 3 mois minimum",
    iconName: "TrendingUp",
    color: "from-emerald-500 to-teal-500",
    bgColor: "from-emerald-50 to-teal-50",
    phases: [
      {
        title: "Référencement technique",
        iconName: "Target",
        items: [
          "On s'assure que votre site est bien lu par Google",
          "On corrige les détails techniques pour qu'il soit rapide et bien structuré",
          "On installe les outils pour que vous puissiez suivre votre visibilité",
        ],
      },
      {
        title: "Optimisation du contenu",
        iconName: "BarChart3",
        items: [
          "On choisit ensemble les mots que vos clients tapent sur Google",
          "On retravaille vos textes pour que Google comprenne exactement ce que vous proposez",
          "On rédige des textes visibles par Google et clairs pour vos visiteurs",
        ],
      },
      {
        title: "Visibilité externe",
        iconName: "Users",
        items: [
          "On inscrit votre entreprise sur des annuaires en ligne et sur Google Maps",
          "On vous aide à obtenir des liens depuis d'autres sites",
          "On crée un blog pour publier des articles et attirer plus de visiteurs",
        ],
      },
      {
        title: "Visibilité durable",
        iconName: "Eye",
        items: [
          "On veille à ce que votre entreprise reste visible en continu",
          "On effectue des ajustements réguliers selon les recherches de vos clients",
          "Vous progressez chaque mois dans les résultats Google",
        ],
      },
    ],
    benefits: ["Plus visible sur Google", "Plus d'appels et de demandes", "Crédibilité renforcée", "ROI mesurable"],
    features: [
      "Audit SEO complet",
      "Une stratégie basée sur des données",
      "Ciblage local ou national",
      "Veille concurrentielle",
    ],
  },
]

export default function OffresClientPage() {
  const whatsappNumber = "+2250143329517"
  const whatsappMessage = "Bonjour, je souhaite discuter de mes besoins avec Fundis !"
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${encodeURIComponent(whatsappMessage)}`

  const navLinks = [
    { name: "ACCUEIL", href: "/" },
    { name: "RÉALISATIONS", href: "/#realisations" },
    { name: "OFFRES", href: "/offres" },
    { name: "BLOG", href: "/blog" },
  ]

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header responsive */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100/50">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg md:rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-gray-200">
                <Image
                  src="/images/logosansarriere.png"
                  alt="Logo Fundis"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-gray-900 text-lg md:text-xl">Fundis</span>
            </div>

            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-300 group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-gray-900 to-black transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            <MobileMenu links={navLinks} whatsappUrl={whatsappUrl} />

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center text-sm text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-full px-4 lg:px-6 py-2"
              style={{
                backgroundColor: "#16a34a",
                border: "none",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#15803d"
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#16a34a"
              }}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Plus d&apos;informations ?
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section responsive */}
      <section className="relative py-12 md:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/grid-background.jpg"
            alt="Background grid"
            fill
            className="object-cover opacity-10"
            priority
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
            <div>
              <Badge className="mb-4 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border-blue-200 px-3 md:px-4 py-2 text-xs md:text-sm font-medium">
                <Zap className="w-3 h-3 md:w-4 md:h-4 mr-2" />
                Nos offres premium
              </Badge>
            </div>

            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent leading-[1.1] pb-2">
              Deux <span className="text-green-600 font-semibold">services</span>, une{" "}
              <span className="text-green-600 font-semibold">promesse</span> : rendre votre entreprise visible et
              crédible là où vos clients vous cherchent — sur{" "}
              <span className="text-green-600 font-semibold">Internet</span>.
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              Deux solutions complémentaires pour atteindre un seul objectif : maîtriser votre image en ligne et occuper
              la première place dans votre secteur.
            </p>
          </div>
        </div>
      </section>

      {/* Offers Overview responsive */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-white to-gray-50/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent mb-4 md:mb-6">
              Nos offres
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Des solutions complètes et sur-mesure pour développer votre présence digitale
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-20">
            {offers.map((offer, index) => (
              <OfferCard key={offer.id} offer={offer} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent mb-4 md:mb-6">
              Comment nous procédons
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Un processus transparent et structuré pour garantir votre succès
            </p>
          </div>

          {/* Process for each offer */}
          {offers.map((offer) => {
            const OfferIcon = getIconByName(offer.iconName)
            return (
              <div key={offer.id} className="mb-20 md:mb-32">
                <div className="text-center mb-12 md:mb-16">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${offer.color} rounded-2xl md:rounded-3xl shadow-lg mb-4 md:mb-6`}
                  >
                    <OfferIcon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                  </div>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
                    {offer.title}
                  </h3>
                  <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">{offer.description}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                  {offer.phases?.map((phase, phaseIndex) => {
                    const PhaseIcon = getIconByName(phase.iconName)
                    return (
                      <MotionFadeUp
                        key={phaseIndex}
                        delay={phaseIndex * 0.1}
                        className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300"
                      >
                        <div
                          className={`inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br ${offer.color} rounded-xl md:rounded-2xl shadow-lg mb-4 md:mb-6`}
                        >
                          <PhaseIcon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                        </div>

                        <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">{phase.title}</h4>

                        <ul className="space-y-2 md:space-y-3">
                          {phase.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start gap-2 md:gap-3">
                              <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-600 text-sm md:text-base leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </MotionFadeUp>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section responsive */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:20px_20px] opacity-30"></div>

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              Prêt à rendre votre expertise visible ?
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed px-4">
              Discutons de votre projet et découvrons ensemble comment nous pouvons vous aider à atteindre vos
              objectifs.
            </p>
            <div className="pt-6 md:pt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-white rounded-full px-8 md:px-12 py-4 md:py-6 text-base md:text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 border-0"
                style={{
                  backgroundColor: "#16a34a",
                  border: "none",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#15803d"
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#16a34a"
                }}
              >
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                Lançons votre vitrine digitale
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer responsive */}
      <footer className="py-12 md:py-16 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-gray-900 to-black rounded-lg md:rounded-xl flex items-center justify-center shadow-lg">
                <div className="flex items-center gap-1 md:gap-2">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg md:rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-gray-200">
                    <Image
                      src="/images/logosansarriere.png"
                      alt="Logo Fundis"
                      width={40}
                      height={40}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
              <span className="font-bold text-gray-900 text-base md:text-lg">Fundis</span>
            </div>

            <div className="text-xs md:text-sm text-gray-500">Fundis © 2025 Tous droits réservés</div>

            <div className="flex gap-4 text-xs md:text-sm text-gray-500">
              <Link href="/mentions-legales" className="hover:text-gray-900 transition-colors duration-300">
                Mentions légales
              </Link>
              <Link href="/ressources" className="hover:text-gray-900 transition-colors duration-300">
                Ressources
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
