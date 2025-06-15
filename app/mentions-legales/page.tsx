"use client"
import { MessageCircle } from "lucide-react"
import Link from "next/link"
import { MobileMenu } from "@/components/client-components/mobile-menu"
import { MotionFadeUp } from "@/components/client-components/motion-wrapper"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export default function MentionsLegalesPage() {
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

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center text-sm text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-full px-4 lg:px-6 py-2"
              style={{
                backgroundColor: "#16a34a",
                ":hover": { backgroundColor: "#15803d" },
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#15803d")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#16a34a")}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </a>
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
          <MotionFadeUp className="max-w-4xl mx-auto space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent">
              Mentions Légales
            </h1>
            <p className="text-gray-600 text-sm md:text-base">Dernière mise à jour : 04/06/2025</p>
          </MotionFadeUp>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Éditeur du site */}
            <Card className="bg-white/50 border-gray-100">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Éditeur du site</h2>
                <div className="space-y-2 text-gray-600">
                  <p>
                    <span className="font-medium">Nom de l&apos;agence :</span> Fundis
                  </p>
                  <p>
                    <span className="font-medium">Adresse :</span> Koumassi, Abidjan, Côte d&apos;Ivoire
                  </p>
                  <p>
                    <span className="font-medium">Téléphone :</span> +225 01 43 32 95 17
                  </p>
                  <p>
                    <span className="font-medium">Adresse email :</span> Kouahoyvonmail@gmail.com
                  </p>
                  <p>
                    <span className="font-medium">Directeur de la publication :</span> Kouassi Christ Yvon Kouaho
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Hébergeur */}
            <Card className="bg-white/50 border-gray-100">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Hébergeur</h2>
                <div className="space-y-2 text-gray-600">
                  <p>
                    <span className="font-medium">Nom de l&apos;hébergeur :</span> Vercel Inc.
                  </p>
                  <p>
                    <span className="font-medium">Adresse :</span> 440 N Barranca Ave #4133, Covina, CA 91723, USA
                  </p>
                  <p>
                    <span className="font-medium">Site Web :</span>{" "}
                    <a
                      href="https://vercel.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      https://vercel.com
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Activité */}
            <Card className="bg-white/50 border-gray-100">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Activité</h2>
                <p className="text-gray-600">
                  Fundis est une agence spécialisée dans la création de sites vitrines et le référencement SEO local, à
                  destination des entreprises industrielles.
                </p>
              </CardContent>
            </Card>

            {/* Propriété intellectuelle */}
            <Card className="bg-white/50 border-gray-100">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Propriété intellectuelle</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    L&apos;ensemble du contenu présent sur ce site (textes, images, illustrations, vidéos, logos, etc.)
                    est la propriété exclusive de Fundis, sauf mention contraire.
                  </p>
                  <p>
                    Toute reproduction, représentation, modification, publication, transmission, altération, totale ou
                    partielle du site ou de son contenu, par quelque procédé que ce soit, et sur quelque support que ce
                    soit, est interdite sans autorisation préalable et écrite de Fundis.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Données personnelles */}
            <Card className="bg-white/50 border-gray-100">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Données personnelles</h2>
                <div className="space-y-4 text-gray-600">
                  <p>Aucune donnée personnelle n&apos;est collectée sans votre consentement.</p>
                  <p>
                    Les données éventuellement collectées via le formulaire de contact ne sont utilisées que dans le
                    cadre de votre demande et ne sont jamais cédées à des tiers.
                  </p>
                  <p>
                    Conformément à la réglementation en vigueur, vous disposez d&apos;un droit d&apos;accès, de
                    rectification et de suppression de vos données. Pour exercer ce droit, contactez-nous à :{" "}
                    <a href="mailto:Kouahoyvonmail@gmail.com" className="text-blue-600 hover:underline">
                      Kouahoyvonmail@gmail.com
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Cookies */}
            <Card className="bg-white/50 border-gray-100">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Cookies</h2>
                <p className="text-gray-600">
                  Ce site peut utiliser des cookies à des fins de statistiques ou de fonctionnement. Vous pouvez à tout
                  moment désactiver les cookies via les paramètres de votre navigateur.
                </p>
              </CardContent>
            </Card>

            {/* Responsabilité */}
            <Card className="bg-white/50 border-gray-100">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Responsabilité</h2>
                <p className="text-gray-600">
                  Fundis s&apos;efforce de fournir sur ce site des informations aussi précises que possible. Toutefois,
                  l&apos;agence ne pourra être tenue responsable des omissions, des inexactitudes ou des carences dans
                  la mise à jour.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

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
