import Image from "next/image"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MobileMenu } from "@/components/client-components/mobile-menu"
import { MotionFadeUp } from "@/components/client-components/motion-wrapper"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Agence SEO à Abidjan | Fundis - Expert en Référencement",
  description:
    "Expert en référencement SEO à Abidjan. Optimisation de sites web, stratégie de contenu et visibilité en ligne pour les entreprises ivoiriennes. Résultats garantis.",
  alternates: {
    canonical: "/ressources/agence-seo-abidjan",
    languages: {
      "fr-FR": "/ressources/agence-seo-abidjan",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://fundis.fr/ressources/agence-seo-abidjan",
    title: "Agence SEO à Abidjan | Solutions de Référencement Efficaces",
    description:
      "Agence SEO à Abidjan : optimisation de sites web, stratégie de contenu et visibilité en ligne pour les entreprises ivoiriennes.",
    siteName: "Fundis",
    images: [
      {
        url: "/images/fundis-seo-agency-og.jpg",
        width: 1200,
        height: 630,
        alt: "Agence SEO Fundis à Abidjan",
      },
    ],
  },
}

export default function AgenceSeoAbidjanPage() {
  const whatsappNumber = "+33123456789"
  const whatsappMessage = "Bonjour, je souhaite améliorer mon référencement avec Fundis !"
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${encodeURIComponent(whatsappMessage)}`

  const navLinks = [
    { name: "ACCUEIL", href: "/" },
    { name: "RÉALISATIONS", href: "/#realisations" },
    { name: "OFFRES", href: "/offres" },
    { name: "BLOG", href: "/blog" },
  ]

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header */}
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
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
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
          <MotionFadeUp className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent">
              Agence SEO à Abidjan
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Optimisez votre visibilité en ligne avec notre expertise en référencement
            </p>
          </MotionFadeUp>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Introduction */}
          <Card className="bg-white/50 border-gray-100">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Votre Expert en Référencement à Abidjan</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Fundis est votre agence SEO de référence à Abidjan. Nous accompagnons les entreprises ivoiriennes dans
                  leur stratégie de référencement naturel pour améliorer leur visibilité en ligne et attirer plus de
                  clients qualifiés.
                </p>
                <p className="text-gray-600">
                  Notre expertise locale nous permet de comprendre les spécificités du marché ivoirien et d&apos;adapter
                  nos stratégies SEO pour maximiser vos résultats.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Services */}
          <Card className="bg-white/50 border-gray-100">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos Services SEO</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Audit & Optimisation</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Audit technique complet</li>
                    <li>• Optimisation on-page</li>
                    <li>• Optimisation technique</li>
                    <li>• Analyse de la concurrence</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Stratégie de Contenu</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Création de contenu optimisé</li>
                    <li>• Stratégie de mots-clés</li>
                    <li>• Netlinking de qualité</li>
                    <li>• Suivi des performances</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Avantages */}
          <Card className="bg-white/50 border-gray-100">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Pourquoi Choisir Fundis pour votre SEO ?</h2>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900">Expertise Locale</h3>
                  <p className="text-gray-600">Une parfaite connaissance du marché ivoirien et de ses spécificités</p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900">Résultats Garantis</h3>
                  <p className="text-gray-600">Des stratégies SEO efficaces et mesurables</p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900">Suivi Personnalisé</h3>
                  <p className="text-gray-600">Un accompagnement sur mesure et des rapports détaillés</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 rounded-full px-8 md:px-12 py-4 md:py-6 text-base md:text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 border-0"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                Améliorons votre référencement ensemble
              </a>
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 md:py-16 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
            <div className="flex items-center gap-1 md:gap-2">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-white rounded-lg md:rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-gray-200">
                <Image
                  src="/images/logosansarriere.png"
                  alt="Logo Fundis"
                  width={30}
                  height={30}
                  className="w-full h-full object-contain"
                />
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
