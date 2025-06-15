"use client";

import { Suspense, useState, useEffect, lazy } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, MessageCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

// Lazy loading des composants lourds avec gestion d'erreur
const MobileMenu = lazy(() =>
  import("@/components/client-components/mobile-menu")
    .then((mod) => ({
      default: mod.MobileMenu,
    }))
    .catch(() => ({
      default: () => (
        <div className="w-8 h-8 bg-gray-100 rounded animate-pulse md:hidden" />
      ),
    }))
);

const MotionFadeUp = lazy(() =>
  import("@/components/client-components/motion-wrapper")
    .then((mod) => ({
      default: mod.MotionFadeUp,
    }))
    .catch(() => ({
      default: ({ children, delay, className }: any) => (
        <div className={className}>{children}</div>
      ),
    }))
);

const OptimizedLogoCarousel = lazy(() =>
  import("@/components/optimized-logo-carousel")
    .then((mod) => ({
      default: mod.OptimizedLogoCarousel,
    }))
    .catch(() => ({
      default: () => (
        <div className="h-24 bg-gray-100 animate-pulse rounded-lg" />
      ),
    }))
);

const PortfolioSlider = lazy(() =>
  import("@/components/client-components/portfolio-slider")
    .then((mod) => ({
      default: mod.PortfolioSlider,
    }))
    .catch(() => ({
      default: () => (
        <div className="h-80 bg-gray-100 animate-pulse rounded-lg" />
      ),
    }))
);

// Portfolio items optimisés
const portfolioItems = siteConfig.portfolioItems || [];

// Composant de fallback optimisé
const ComponentSkeleton = ({ height = "h-20" }: { height?: string }) => (
  <div className={`${height} bg-gray-100 animate-pulse rounded-lg`} />
);

export default function LandingPage() {
  const [clientLogos, setClientLogos] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Charger les logos de manière asynchrone avec optimisation
  useEffect(() => {
    const loadLogos = async () => {
      try {
        const { clientLogos: logos } = await import(
          "@/components/client-logos"
        );
        setClientLogos(logos || []);
        setIsLoaded(true);
      } catch (error) {
        console.error("Erreur lors du chargement des logos:", error);
        setClientLogos([]);
        setIsLoaded(true);
      }
    };

    // Délai pour éviter le blocage du thread principal
    const timer = setTimeout(loadLogos, 100);
    return () => clearTimeout(timer);
  }, []);

  const whatsappUrl = `https://wa.me/${
    siteConfig.whatsappNumber?.replace("+", "") || ""
  }?text=${encodeURIComponent(siteConfig.whatsappMessage || "")}`;

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header responsive */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100/50">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-6">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            {/* Logo */}
            <div className="flex items-center gap-1 md:gap-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg md:rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-gray-200">
                <Image
                  src="/images/logosansarriere.png"
                  alt="Logo Fundis - Agence Web Abidjan"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                  priority
                  sizes="(max-width: 768px) 32px, 40px"
                />
              </div>
              <span className="font-bold text-gray-900 text-lg md:text-xl">
                {siteConfig.name}
              </span>
            </div>

            {/* Navigation Desktop */}
            <nav
              className="hidden md:flex items-center gap-4 lg:gap-6"
              role="navigation"
              aria-label="Navigation principale"
            >
              {siteConfig.navLinks?.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-300 group"
                  prefetch={false}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-gray-900 to-black transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <Suspense
              fallback={
                <div className="w-8 h-8 bg-gray-100 rounded animate-pulse md:hidden" />
              }
            >
              <MobileMenu
                links={siteConfig.navLinks || []}
                whatsappUrl={whatsappUrl}
              />
            </Suspense>

            {/* WhatsApp Button Desktop */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center text-sm text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-full px-4 lg:px-6 py-2"
              style={{
                backgroundColor: "#16a34a",
                border: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#15803d";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#16a34a";
              }}
              aria-label="Contacter Fundis sur WhatsApp"
            >
              <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
              Notre WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section responsive */}
      <section className="relative py-16 md:py-20 lg:py-24 overflow-hidden">
        {/* Background avec image grid optimisée */}
        <div className="absolute inset-0">
          <Image
            src="/images/grid-background.jpg"
            alt=""
            fill
            className="object-cover opacity-10"
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
            <Suspense fallback={<ComponentSkeleton height="h-32" />}>
              <MotionFadeUp>
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent leading-[1.1] pb-2">
                  On vous crée un site web professionnel qui rend votre
                  expertise
                  <span className="text-green-600 font-semibold">
                    {" "}
                    [visible]
                  </span>
                  ,
                  <span className="text-green-600 font-semibold">
                    {" "}
                    [crédible]
                  </span>
                  et{" "}
                  <span className="text-green-600 font-semibold">
                    {" "}
                    [domine]
                  </span>{" "}
                  les résultats dans votre secteur
                </h1>
              </MotionFadeUp>
            </Suspense>

            <Suspense fallback={<ComponentSkeleton height="h-16" />}>
              <MotionFadeUp delay={0.2}>
                <p className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
                  Un site conçu avec une approche data-driven pour montrer ce
                  que vous faites, et prouver que vous êtes le bon choix — dès
                  les premières secondes
                </p>
              </MotionFadeUp>
            </Suspense>

            <Suspense fallback={<ComponentSkeleton height="h-14" />}>
              <MotionFadeUp delay={0.4} className="pt-4 md:pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-white rounded-full px-8 md:px-12 py-4 md:py-6 text-base md:text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300"
                  style={{
                    backgroundColor: "#16a34a",
                    border: "none",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#15803d";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#16a34a";
                  }}
                  aria-label="Échanger avec Fundis sur WhatsApp"
                >
                  <MessageCircle
                    className="w-4 h-4 md:w-5 md:h-5 mr-2"
                    aria-hidden="true"
                  />
                  Échangeons dès maintenant
                </a>
              </MotionFadeUp>
            </Suspense>

            {/* Testimonial responsive */}
            <Suspense fallback={<ComponentSkeleton height="h-40" />}>
              <MotionFadeUp
                delay={0.6}
                className="pt-8 md:pt-12 max-w-lg mx-auto px-4"
              >
                <div className="bg-white/60 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-xl border border-white/20">
                  <p className="text-gray-700 italic mb-4 md:mb-6 text-base md:text-lg leading-relaxed">
                    &quot;Nous avons été impressionnés par la rigueur et le sens
                    du détail. Chaque demande a été exécutée avec un niveau de
                    qualité supérieur et dans un timing parfait.&quot;
                  </p>

                  <div className="flex items-center justify-center gap-3 md:gap-4">
                    <Avatar className="w-10 h-10 md:w-12 md:h-12 ring-2 ring-white shadow-lg">
                      <AvatarImage
                        src="/images/tata.jpg"
                        alt="Elisabeth Bouda, Directrice Générale SITC"
                        className="object-cover"
                        sizes="(max-width: 768px) 40px, 48px"
                        loading="lazy"
                      />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                        EB
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900 text-base md:text-lg">
                        Directrice Générale SITC
                      </div>
                      <div
                        className="flex items-center gap-1 mb-1"
                        role="img"
                        aria-label="5 étoiles sur 5"
                      >
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </MotionFadeUp>
            </Suspense>
          </div>
        </div>
      </section>

      {/* Clients Section responsive */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50/50 to-white border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-gray-600 mb-8 md:mb-12 text-base md:text-lg px-4">
              Ils nous ont confié leur image, nous avons livré leur vitrine
              digitale.
            </p>
          </div>

          <div className="flex justify-center items-center">
            <Suspense fallback={<ComponentSkeleton height="h-24" />}>
              {isLoaded && (
                <OptimizedLogoCarousel logos={clientLogos} columnCount={3} />
              )}
            </Suspense>
          </div>
        </div>
      </section>

      {/* Main Content Section responsive */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-white to-gray-50/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center space-y-12 md:space-y-16">
              <Suspense fallback={<ComponentSkeleton height="h-32" />}>
                <MotionFadeUp>
                  <div className="text-center px-4">
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
                      Ils recherchent sur google avant de vous appeler
                    </h2>
                  </div>
                </MotionFadeUp>
              </Suspense>

              <Suspense fallback={<ComponentSkeleton height="h-14" />}>
                <MotionFadeUp delay={0.2}>
                  <div className="flex justify-center">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-white rounded-full px-8 md:px-12 py-4 md:py-6 text-base md:text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300"
                      style={{
                        backgroundColor: "#16a34a",
                        border: "none",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#15803d";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#16a34a";
                      }}
                      aria-label="Discuter avec Fundis sur WhatsApp"
                    >
                      <MessageCircle
                        className="w-4 h-4 md:w-5 md:h-5 mr-2"
                        aria-hidden="true"
                      />
                      Discuter sur WhatsApp
                    </a>
                  </div>
                </MotionFadeUp>
              </Suspense>

              <Suspense fallback={<ComponentSkeleton height="h-32" />}>
                <MotionFadeUp delay={0.4}>
                  <div className="text-center px-4">
                    <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
                      Votre expertise mérite mieux qu&apos;une simple carte de
                      visite
                    </h3>
                  </div>
                </MotionFadeUp>
              </Suspense>

              <Suspense fallback={<ComponentSkeleton height="h-16" />}>
                <MotionFadeUp delay={0.6}>
                  <div className="text-center pt-6 md:pt-8 px-4">
                    <p className="text-lg md:text-xl text-gray-600">
                      Et nos{" "}
                      <span className="font-bold text-gray-900 bg-gradient-to-r from-gray-100 to-gray-200 px-3 md:px-4 py-2 rounded-full shadow-sm border border-gray-200">
                        Partenaires
                      </span>{" "}
                      l&apos;ont bien compris.
                    </p>
                  </div>
                </MotionFadeUp>
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section responsive */}
      <section
        id="realisations"
        className="py-24 md:py-32 bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
              Quelques réalisations
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Nous les avons accompagnées dans la réalisation de leurs objectifs
            </p>
          </div>

          <Suspense fallback={<ComponentSkeleton height="h-80" />}>
            <PortfolioSlider portfolioItems={portfolioItems} />
          </Suspense>
        </div>
      </section>

      {/* CTA Section avec bouton WhatsApp */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:20px_20px] opacity-30"></div>

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6">
              Prêt à faire de votre image un avantage concurrentiel ?
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed px-4">
              Parlons de votre activité — et voyons comment un bon site peut la
              rendre plus crédible et visible.
            </p>
            <div className="pt-6 md:pt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-white rounded-full px-8 md:px-12 py-4 md:py-6 text-base md:text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300"
                style={{
                  backgroundColor: "#16a34a",
                  border: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#15803d";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#16a34a";
                }}
                aria-label="Discuter de votre projet numérique avec Fundis"
              >
                <MessageCircle
                  className="w-4 h-4 md:w-5 md:h-5 mr-2"
                  aria-hidden="true"
                />
                Discussions de votre projet numérique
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
                  sizes="(max-width: 768px) 24px, 32px"
                  loading="lazy"
                />
              </div>
              <span className="font-bold text-gray-900 text-base md:text-lg">
                {siteConfig.name}
              </span>
            </div>

            <div className="text-xs md:text-sm text-gray-500">
              {siteConfig.name} © {new Date().getFullYear()} Tous droits
              réservés
            </div>

            <div className="flex gap-4 text-xs md:text-sm text-gray-500">
              <Link
                href="/mentions-legales"
                className="hover:text-gray-900 transition-colors duration-300"
                prefetch={false}
              >
                Mentions légales
              </Link>
              <Link
                href="/ressources"
                className="hover:text-gray-900 transition-colors duration-300"
                prefetch={false}
              >
                Ressources
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
