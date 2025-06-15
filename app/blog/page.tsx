"use client"
import { Suspense, useState, useEffect } from "react"
import { MessageCircle } from "lucide-react"
import Link from "next/link"
import { MobileMenu } from "@/components/client-components/mobile-menu"
import { ArticleFilter } from "@/components/client-components/article-filter"
import { FeaturedArticle } from "@/components/client-components/featured-article"
import { MotionFadeUp } from "@/components/client-components/motion-wrapper"
import Image from "next/image"

// Interface pour les articles
interface Article {
  id: number
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  readTime: string
  category: string
  tags: string[]
  image: string
  featured: boolean
  published: boolean
  status: "draft" | "published" | "scheduled"
  scheduledDate?: string
  scheduledTime?: string
}

const categories = ["Tous", "SEO", "Conversion", "Design", "Analytics"]

export default function BlogPage() {
  const [articles, setArticles] = useState<Article[]>([])

  // Charger les articles depuis le localStorage au chargement de la page
  useEffect(() => {
    const savedArticles = localStorage.getItem("fundis-articles")
    if (savedArticles) {
      const parsedArticles = JSON.parse(savedArticles) as Article[]
      // Ne montrer que les articles publiés
      const publishedArticles = parsedArticles.filter((article) => article.status === "published")
      if (publishedArticles.length > 0) {
        setArticles(publishedArticles)
      }
    }
  }, [])

  // Numéro WhatsApp
  const whatsappNumber = "+2250143329517"
  const whatsappMessage = "Bonjour, je souhaite discuter de mon projet digital avec Fundis !"
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${encodeURIComponent(whatsappMessage)}`

  const navLinks = [
    { name: "ACCUEIL", href: "/" },
    { name: "RÉALISATIONS", href: "/#realisations" },
    { name: "OFFRES", href: "/offres" },
    { name: "BLOG", href: "/blog" },
  ]

  // Nous utiliserons les articles chargés pour le rendu
  const featuredArticle = articles.find((article) => article.featured)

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
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#15803d")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#16a34a")}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section responsive */}
      <section className="relative py-24 md:py-32 lg:py-40 overflow-hidden">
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
          <MotionFadeUp className="max-w-4xl mx-auto space-y-6 md:space-y-8">
            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
              Blog Fundis
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              Conseils, stratégies et insights pour optimiser votre présence digitale et booster vos conversions.
            </p>
          </MotionFadeUp>
        </div>
      </section>

      {/* Search and Filters responsive */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <Suspense fallback={<div className="h-20 bg-gray-100 animate-pulse rounded-lg" />}>
            <ArticleFilter articles={articles} categories={categories} />
          </Suspense>
        </div>
      </section>

      {/* Featured Article responsive */}
      {featuredArticle && (
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <Suspense fallback={<div className="h-80 bg-gray-100 animate-pulse rounded-lg" />}>
              <FeaturedArticle article={featuredArticle} />
            </Suspense>
          </div>
        </section>
      )}

      {/* CTA Section responsive */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:20px_20px] opacity-30"></div>

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              Prêt à faire de votre image un avantage concurrentiel ?
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed px-4">
              Parlons de votre activité — et voyons comment un bon site peut la rendre plus crédible et visible.
            </p>
            <div className="pt-6 md:pt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-white rounded-full px-8 md:px-12 py-4 md:py-6 text-base md:text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 border-0"
                style={{
                  backgroundColor: "#16a34a",
                  ":hover": { backgroundColor: "#15803d" },
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#15803d")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#16a34a")}
              >
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                Prêt à devenir incontournable dans votre secteur ?
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer responsive */}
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
