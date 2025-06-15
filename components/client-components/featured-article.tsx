"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import Link from "next/link"

interface Article {
  id: number
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
  image: string
}

interface FeaturedArticleProps {
  article: Article
}

export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <motion.div
      className="max-w-6xl mx-auto"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 md:mb-12 text-center">Article vedette</h2>

      <Card className="overflow-hidden border-0 shadow-2xl bg-white">
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="relative">
            <div className="w-full h-64 md:h-80 lg:h-full bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
              <div className="text-6xl">📝</div>
            </div>
          </div>
          <div className="p-6 md:p-8 lg:p-12 flex flex-col justify-center">
            <Badge className="w-fit mb-3 md:mb-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs md:text-sm">
              {article.category}
            </Badge>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4">{article.title}</h3>

            <p className="text-gray-600 mb-4 md:mb-6 text-base md:text-lg leading-relaxed">{article.excerpt}</p>

            <div className="flex items-center gap-2 md:gap-4 text-xs md:text-sm text-gray-500 mb-4 md:mb-6">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                {new Date(article.date).toLocaleDateString("fr-FR")}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 md:w-4 md:h-4" />
                {article.readTime}
              </div>
            </div>

            <Link href={`/blog/${article.id}`}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-gray-900 to-black text-white hover:from-black hover:to-gray-900 rounded-full px-6 md:px-8 text-sm md:text-base"
              >
                Lire l'article complet
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
