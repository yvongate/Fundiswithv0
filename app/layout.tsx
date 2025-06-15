import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { siteConfig } from "@/config/site"
import { ThemeProvider } from "@/components/theme-provider"
import { GoogleAnalytics } from "@next/third-parties/google"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Agence Web à Abidjan`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Agence web à Abidjan spécialisée dans la création de sites web professionnels et le référencement SEO. Transformez votre présence en ligne avec Fundis. Solutions digitales sur-mesure pour entreprises ivoiriennes.",
  keywords: [
    "Agence web Abidjan",
    "Création site web Abidjan",
    "SEO Abidjan",
    "Agence digitale Abidjan",
    "Développement web Côte d'Ivoire",
    "Marketing digital Abidjan",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    title: `${siteConfig.name} | Agence Web à Abidjan`,
    description:
      "Agence web à Abidjan spécialisée dans la création de sites web professionnels et le référencement SEO. Transformez votre présence en ligne avec Fundis.",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Agence Web à Abidjan`,
    description:
      "Agence web à Abidjan spécialisée dans la création de sites web professionnels et le référencement SEO. Transformez votre présence en ligne avec Fundis.",
    creator: siteConfig.name,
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
  icons: {
    icon: "/images/logosansarriere.png",
    shortcut: "/images/logosansarriere.png",
    apple: "/images/logosansarriere.png",
  },
  manifest: "/site.webmanifest",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta
          name="description"
          content="Agence web à Abidjan spécialisée dans la création de sites web professionnels et le référencement SEO. Transformez votre présence en ligne avec Fundis. Solutions digitales sur-mesure pour entreprises ivoiriennes."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/logosansarriere.png" sizes="any" />
        <link rel="apple-touch-icon" href="/images/logosansarriere.png" />
        <link rel="canonical" href={siteConfig.url} />
      </head>
      <body className={`${inter.className} min-h-screen bg-background font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  )
}
