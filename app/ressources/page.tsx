import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { MobileMenu } from "@/components/client-components/mobile-menu"

export default function RessourcesPage() {
  // Numéro WhatsApp
  const whatsappNumber = "+33123456789"
  const whatsappMessage = "Bonjour, je souhaite discuter de mon projet web avec Fundis !"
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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Ressources</h1>

          <div className="grid gap-6 md:gap-8">
            {/* Section Mots-clés SEO */}
            <Card className="bg-white/50 border-gray-100">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Nos Expertises à Abidjan</h2>
                <p className="text-gray-600 mb-6">
                  Découvrez nos services et notre expertise en création de sites web et référencement à Abidjan.
                </p>
                <div className="grid gap-4">
                  <Link
                    href="/ressources/agence-digital-abidjan"
                    className="block p-4 bg-white/80 rounded-lg hover:bg-white transition-all duration-300 border border-gray-100 shadow-sm hover:shadow-md"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">Agence Digital Abidjan</h3>
                    <p className="text-gray-600 text-sm">
                      Votre partenaire digital à Abidjan pour une présence en ligne optimale
                    </p>
                  </Link>

                  <Link
                    href="/ressources/site-web-abidjan"
                    className="block p-4 bg-white/80 rounded-lg hover:bg-white transition-all duration-300 border border-gray-100 shadow-sm hover:shadow-md"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">Site Web Abidjan</h3>
                    <p className="text-gray-600 text-sm">
                      Création de sites web professionnels adaptés au marché ivoirien
                    </p>
                  </Link>

                  <Link
                    href="/ressources/site-web"
                    className="block p-4 bg-white/80 rounded-lg hover:bg-white transition-all duration-300 border border-gray-100 shadow-sm hover:shadow-md"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">Site Web</h3>
                    <p className="text-gray-600 text-sm">Solutions web complètes pour votre entreprise</p>
                  </Link>

                  <Link
                    href="/ressources/creation-site-internet-abidjan"
                    className="block p-4 bg-white/80 rounded-lg hover:bg-white transition-all duration-300 border border-gray-100 shadow-sm hover:shadow-md"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">Création de Site Internet Abidjan</h3>
                    <p className="text-gray-600 text-sm">Sites web sur mesure pour les entreprises d&apos;Abidjan</p>
                  </Link>

                  <Link
                    href="/ressources/agence-seo-abidjan"
                    className="block p-4 bg-white/80 rounded-lg hover:bg-white transition-all duration-300 border border-gray-100 shadow-sm hover:shadow-md"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">Agence SEO Abidjan</h3>
                    <p className="text-gray-600 text-sm">
                      Optimisation de votre visibilité sur les moteurs de recherche
                    </p>
                  </Link>
                </div>
              </CardContent>
            </Card>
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
