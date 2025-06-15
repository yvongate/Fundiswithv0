"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { MessageCircle } from "lucide-react"
import Link from "next/link"

interface MobileMenuProps {
  links: { name: string; href: string }[]
  whatsappUrl: string
}

export function MobileMenu({ links, whatsappUrl }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50 p-2 rounded-md hover:bg-gray-100 transition-colors"
        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {isOpen && (
        <>
          {/* Overlay avec fond plus opaque */}
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Menu avec fond blanc solide */}
          <div
            id="mobile-menu"
            className="fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] bg-white shadow-2xl border-l border-gray-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.98)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="flex flex-col h-full bg-white">
              {/* Header avec fond blanc */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white">
                <h2 id="mobile-menu-title" className="font-bold text-gray-900 text-lg">
                  Menu
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-md hover:bg-gray-100 transition-colors"
                  aria-label="Fermer le menu"
                >
                  <X className="h-5 w-5 text-gray-700" />
                </button>
              </div>

              {/* Navigation avec fond blanc */}
              <nav className="flex-1 p-6 bg-white" role="navigation" aria-label="Navigation mobile">
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="block text-lg font-medium text-gray-900 hover:text-green-600 transition-colors py-3 px-2 rounded-md hover:bg-gray-50"
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* WhatsApp Button avec fond blanc */}
              <div className="p-6 border-t border-gray-200 bg-white">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full text-white rounded-full px-6 py-3 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{
                    backgroundColor: "#16a34a",
                    border: "none",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#15803d"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#16a34a"
                  }}
                  onClick={() => setIsOpen(false)}
                  aria-label="Contacter Fundis sur WhatsApp"
                >
                  <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
                  Contactez-nous
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
