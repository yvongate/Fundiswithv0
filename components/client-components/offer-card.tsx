"use client"

import { motion } from "framer-motion"
import { Clock, CheckCircle, Sparkles, MessageCircle, ArrowRight, Globe, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface Offer {
  id: string
  title: string
  subtitle: string
  description: string
  price: string
  duration: string
  iconName: string
  color: string
  bgColor: string
  features: string[]
}

interface OfferCardProps {
  offer: Offer
  index: number
}

// Fonction pour obtenir l'icône par nom
const getIconByName = (iconName: string) => {
  const icons: { [key: string]: any } = {
    Globe,
    TrendingUp,
  }
  return icons[iconName] || Globe
}

export function OfferCard({ offer, index }: OfferCardProps) {
  const whatsappNumber = "+33123456789"
  const whatsappMessage = `Bonjour, je suis intéressé par votre offre "${offer.title}". Pouvons-nous en discuter ?`
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${encodeURIComponent(whatsappMessage)}`

  const IconComponent = getIconByName(offer.iconName)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <Card className="relative overflow-hidden border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 bg-white">
        <div className={`absolute inset-0 bg-gradient-to-br ${offer.bgColor} opacity-50`} />

        <CardContent className="relative p-6 md:p-8">
          <div className="flex items-start justify-between mb-6">
            <div className={`p-3 md:p-4 rounded-2xl bg-gradient-to-br ${offer.color} shadow-lg`}>
              <IconComponent className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
            <Badge variant="secondary" className="bg-white/80 backdrop-blur-sm text-xs md:text-sm">
              <Clock className="w-3 h-3 mr-1" />
              {offer.duration}
            </Badge>
          </div>

          <div className="mb-6">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{offer.title}</h3>
            <p
              className={`text-base md:text-lg font-semibold bg-gradient-to-r ${offer.color} bg-clip-text text-transparent mb-3`}
            >
              {offer.subtitle}
            </p>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">{offer.description}</p>
          </div>

          <div className="mb-8">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl md:text-3xl font-bold text-gray-900">{offer.price}</span>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 text-sm md:text-base">
              <Sparkles className="w-4 h-4" />
              Inclus dans cette offre
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {offer.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-xs md:text-sm text-gray-600">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <Button
            asChild
            className={`w-full bg-gradient-to-r from-green-500 to-green-600 text-white border-0 hover:from-green-600 hover:to-green-700 hover:shadow-xl transition-all duration-300 py-4 md:py-6 text-base md:text-lg font-semibold rounded-xl group`}
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-2" />
              Discuter sur WhatsApp
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
