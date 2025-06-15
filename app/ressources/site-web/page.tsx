import Image from "next/image"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MobileMenu } from "@/components/client-components/mobile-menu"
import { MotionFadeUp } from "@/components/client-components/motion-wrapper"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Création de Site Web | Fundis - Solutions Web Professionnelles",
  description:
    "Expert en création de sites web professionnels. Sites vitrines, e-commerce et applications web sur mesure. Design moderne, responsive et optimisé pour le référencement.",
  alternates: {
    canonical: "/ressources/site-web",
    languages: {
      "fr-FR": "/ressources/site-web",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://fundis.fr/ressources/site-web",
    title: "Création de Site Web | Solutions Web Modernes et Performantes",
    description:
      "Création de sites web professionnels : sites vitrines, e-commerce et applications web sur mesure avec un design moderne et une performance optimale.",
    siteName: "Fundis",
    images: [
      {
        url: "/images/fundis-web-solutions-og.jpg",
        width: 1200,
        height: 630,
        alt: "Solutions Web Professionnelles par Fundis",
      },
    ],
  },
}

export default function SiteWebPage() {
  const whatsappNumber = "+33123456789"
  const whatsappMessage = "Bonjour, je souhaite en savoir plus sur la création de site web avec Fundis !"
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
              Création de Site Web Professionnel
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Des solutions web modernes et performantes pour votre entreprise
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Votre Expert en Création de Sites Web</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 mb-4">
                  Fundis est votre expert en création de sites web professionnels. Nous concevons des solutions web
                  modernes, performantes et optimisées pour le référencement, adaptées à vos objectifs commerciaux.
                </p>
                <p className="text-gray-600">
                  Notre approche combine design moderne, performance technique et expérience utilisateur optimale pour
                  vous offrir un site web qui se démarque de la concurrence.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Services */}
          <Card className="bg-white/50 border-gray-100">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Nos Solutions Web</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Sites Vitrines</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Design moderne et professionnel</li>
                    <li>• Interface intuitive et responsive</li>
                    <li>• Optimisation SEO intégrée</li>
                    <li>• Intégration des réseaux sociaux</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">E-commerce</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Boutique en ligne complète</li>
                    <li>• Système de paiement sécurisé</li>
                    <li>• Gestion des stocks et commandes</li>
                    <li>• Interface d&apos;administration</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Processus */}
          <Card className="bg-white/50 border-gray-100">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre Processus de Création</h2>
              <div className="grid gap-6 md:grid-cols-4">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900">1. Analyse</h3>
                  <p className="text-gray-600">Étude de vos besoins et objectifs</p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900">2. Design</h3>
                  <p className="text-gray-600">Création d&apos;une maquette personnalisée</p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900">3. Développement</h3>
                  <p className="text-gray-600">Intégration et programmation</p>
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900">4. Livraison</h3>
                  <p className="text-gray-600">Tests et mise en ligne</p>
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
                Parlons de votre projet web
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
