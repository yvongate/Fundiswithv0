"use client"
import React, { useCallback, useEffect, useMemo, useState } from "react"
import Image from "next/image"

interface Logo {
  name: string
  id: number
  icon: string
  imageSrc: string
}

interface OptimizedLogoCarouselProps {
  columnCount?: number
  logos: Logo[]
}

const LogoColumn: React.FC<{
  logos: Logo[]
  index: number
  currentTime: number
}> = React.memo(({ logos, index, currentTime }) => {
  // Vérification de sécurité
  if (!logos || logos.length === 0) return null

  const cycleInterval = 3000
  const columnDelay = index * 300
  const adjustedTime = (currentTime + columnDelay) % (cycleInterval * logos.length)
  const currentIndex = Math.floor(adjustedTime / cycleInterval)
  const currentLogo = logos[currentIndex]

  if (!currentLogo) return null

  return (
    <div className="relative h-16 w-28 overflow-hidden md:h-20 md:w-32 lg:h-24 lg:w-36 transition-opacity duration-500">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 max-h-[70%] max-w-[70%] opacity-60 hover:opacity-100 transition-opacity duration-300">
          <Image
            src={currentLogo.imageSrc || "/placeholder.svg"}
            alt={`Logo ${currentLogo.name}`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 48px, (max-width: 1024px) 64px, 80px"
          />
        </div>
      </div>
    </div>
  )
})

LogoColumn.displayName = "LogoColumn"

export function OptimizedLogoCarousel({
  columnCount = 3,
  logos = [], // Valeur par défaut
}: OptimizedLogoCarouselProps) {
  const [currentTime, setCurrentTime] = useState(0)

  const updateTime = useCallback(() => {
    setCurrentTime((prevTime) => prevTime + 200)
  }, [])

  useEffect(() => {
    const intervalId = setInterval(updateTime, 200)
    return () => clearInterval(intervalId)
  }, [updateTime])

  const logoSets = useMemo(() => {
    // Vérification de sécurité pour s'assurer que logos est un tableau
    if (!Array.isArray(logos) || logos.length === 0) {
      return Array.from({ length: columnCount }, () => [])
    }

    const columns: Logo[][] = Array.from({ length: columnCount }, () => [])
    logos.forEach((logo, index) => {
      columns[index % columnCount].push(logo)
    })
    return columns
  }, [logos, columnCount])

  // Si pas de logos, afficher un placeholder
  if (!Array.isArray(logos) || logos.length === 0) {
    return (
      <div className="flex space-x-4 md:space-x-6 lg:space-x-8 justify-center">
        {Array.from({ length: columnCount }).map((_, index) => (
          <div
            key={index}
            className="relative h-16 w-28 overflow-hidden md:h-20 md:w-32 lg:h-24 lg:w-36 bg-gray-100 animate-pulse rounded-lg"
          />
        ))}
      </div>
    )
  }

  return (
    <div className="flex space-x-4 md:space-x-6 lg:space-x-8 justify-center">
      {logoSets.map((logoSet, index) => (
        <LogoColumn key={index} logos={logoSet} index={index} currentTime={currentTime} />
      ))}
    </div>
  )
}
