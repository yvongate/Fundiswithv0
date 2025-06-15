"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown } from "lucide-react"
import Image from "next/image"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Sparkles } from "lucide-react"

interface PortfolioItem {
  id: number
  siteName: string
  companyLogo: string | { src: string; alt: string; width: number; height: number }
  screenshot: string
  description: string
  clientName: string
  clientAvatar: string | { src: string; alt: string; width: number; height: number }
  testimonial: string
  category: string
}

interface PortfolioSliderProps {
  portfolioItems: PortfolioItem[]
}

export function PortfolioSlider({ portfolioItems }: PortfolioSliderProps) {
  const [currentItems, setCurrentItems] = useState(portfolioItems)
  const [isAnimating, setIsAnimating] = useState(false)
  const currentItem = currentItems[0]

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentItems((prev) => {
        const newItems = [...prev]
        const firstItem = newItems.shift()
        if (firstItem) newItems.push(firstItem)
        return newItems
      })
      setIsAnimating(false)
    }, 300)
  }

  const handlePrev = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentItems((prev) => {
        const newItems = [...prev]
        const lastItem = newItems.pop()
        if (lastItem) newItems.unshift(lastItem)
        return newItems
      })
      setIsAnimating(false)
    }, 300)
  }

  // Debug: Afficher les items disponibles
  console.log(
    "Portfolio items:",
    currentItems.map((item) => ({ id: item.id, siteName: item.siteName, screenshot: item.screenshot })),
  )
  console.log("Current item:", {
    id: currentItem?.id,
    siteName: currentItem?.siteName,
    screenshot: currentItem?.screenshot,
  })

  if (!currentItem) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Aucun projet à afficher</p>
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-start overflow-hidden">
      {/* Left side - Portfolio Image */}
      <div className="relative group order-2 lg:order-1">
        <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl lg:shadow-2xl border border-gray-100">
          <Image
            src={currentItem.screenshot || "/placeholder.svg"}
            alt={`Site web ${currentItem.siteName}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority={false}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

          {/* Site Name Overlay */}
          <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 bg-white/90 backdrop-blur-xl rounded-xl lg:rounded-2xl px-4 py-3 lg:px-6 lg:py-4 shadow-lg border border-white/20">
            <div className="flex items-center gap-2 lg:gap-3">
              {typeof currentItem.companyLogo === "string" ? (
                <span className="text-xl lg:text-3xl">{currentItem.companyLogo}</span>
              ) : (
                <Image
                  src={currentItem.companyLogo.src || "/placeholder.svg"}
                  alt={currentItem.companyLogo.alt}
                  width={currentItem.companyLogo.width}
                  height={currentItem.companyLogo.height}
                  className="h-8 lg:h-12 w-auto"
                />
              )}
              <div>
                <span className="font-bold text-gray-900 text-sm lg:text-lg">{currentItem.siteName}</span>
                <div className="text-xs lg:text-sm text-gray-600">{currentItem.category}</div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 lg:gap-3">
            <button
              onClick={handlePrev}
              disabled={isAnimating}
              className="group p-3 lg:p-4 bg-white/90 backdrop-blur-xl rounded-full shadow-lg lg:shadow-xl border border-white/20 hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Projet précédent"
            >
              <ChevronUp size={16} className="lg:w-5 lg:h-5 text-gray-700 group-hover:text-black transition-colors" />
            </button>

            <button
              onClick={handleNext}
              disabled={isAnimating}
              className="group p-3 lg:p-4 bg-white/90 backdrop-blur-xl rounded-full shadow-lg lg:shadow-xl border border-white/20 hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Projet suivant"
            >
              <ChevronDown size={16} className="lg:w-5 lg:h-5 text-gray-700 group-hover:text-black transition-colors" />
            </button>
          </div>

          {/* Indicateurs de position */}
          <div className="absolute top-4 left-4 lg:top-6 lg:left-6">
            <div className="flex gap-2">
              {portfolioItems.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === portfolioItems.findIndex((item) => item.id === currentItem.id)
                      ? "bg-white shadow-lg"
                      : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Content */}
      <div className="space-y-6 lg:space-y-8 order-1 lg:order-2">
        <div className="flex items-center gap-3 lg:gap-4">
          {typeof currentItem.companyLogo === "string" ? (
            <div className="text-2xl lg:text-4xl">{currentItem.companyLogo}</div>
          ) : (
            <Image
              src={currentItem.companyLogo.src || "/placeholder.svg"}
              alt={currentItem.companyLogo.alt}
              width={currentItem.companyLogo.width}
              height={currentItem.companyLogo.height}
              className="h-8 lg:h-12 w-auto"
            />
          )}
          <div>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">{currentItem.siteName}</h3>
            <span className="inline-flex items-center px-2 lg:px-3 py-1 rounded-full text-xs lg:text-sm font-medium bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200">
              {currentItem.category}
            </span>
          </div>
        </div>

        <p className="text-gray-600 leading-relaxed text-base lg:text-lg">{currentItem.description}</p>

        {/* Testimonial card */}
        <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-xl lg:rounded-2xl p-6 lg:p-8 shadow-lg border border-gray-100">
          <div className="absolute top-3 right-3 lg:top-4 lg:right-4">
            <Sparkles className="w-5 h-5 lg:w-6 lg:h-6 text-yellow-400" />
          </div>

          <p className="text-gray-700 italic mb-4 lg:mb-6 text-sm lg:text-lg leading-relaxed">
            "{currentItem.testimonial}"
          </p>

          <div className="flex items-center gap-3 lg:gap-4">
            <Avatar className="w-10 h-10 lg:w-12 lg:h-12 ring-2 ring-gray-200">
              {typeof currentItem.clientAvatar === "string" ? (
                <AvatarImage src={currentItem.clientAvatar || "/placeholder.svg"} alt={currentItem.clientName} />
              ) : (
                <AvatarImage
                  src={currentItem.clientAvatar.src || "/placeholder.svg"}
                  alt={currentItem.clientAvatar.alt}
                />
              )}
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-sm lg:text-base">
                {currentItem.clientName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold text-gray-900 text-sm lg:text-lg">{currentItem.clientName}</div>
              <div className="text-xs lg:text-sm text-gray-600">Client satisfait</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
