"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Image from "next/image";

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  image: string;
  url: string;
  category: string;
}

interface PortfolioSliderProps {
  portfolioItems: PortfolioItem[];
}

export function PortfolioSlider({ portfolioItems = [] }: PortfolioSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!portfolioItems || portfolioItems.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">
          Aucune réalisation à afficher pour le moment.
        </p>
      </div>
    );
  }

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % portfolioItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + portfolioItems.length) % portfolioItems.length
    );
  };

  const currentItem = portfolioItems[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="relative h-64 md:h-80">
          <Image
            src={currentItem.image || "/placeholder.svg"}
            alt={currentItem.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 896px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white">
            <span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium mb-2">
              {currentItem.category}
            </span>
            <h3 className="text-xl font-bold mb-1">{currentItem.title}</h3>
            <p className="text-sm opacity-90">{currentItem.description}</p>
          </div>
          {currentItem.url !== "#" && (
            <a
              href={currentItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-2 rounded-full text-white hover:bg-white/30 transition-colors"
              aria-label="Voir le site"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {portfolioItems.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-colors"
            aria-label="Projet précédent"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-colors"
            aria-label="Projet suivant"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="flex justify-center mt-6 space-x-2">
            {portfolioItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-gray-900" : "bg-gray-300"
                }`}
                aria-label={`Aller au projet ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
