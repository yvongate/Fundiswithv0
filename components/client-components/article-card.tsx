"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, User, ArrowRight, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

interface Article {
  id: number
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  category: string
  tags: string[]
  image: string
  featured?: boolean
}

interface ArticleCardProps {
  article: Article
  index: number
}

export function ArticleCard({ article, index }: ArticleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white h-full">
        <div className="relative overflow-hidden">
          <div className="w-full h-40 md:h-48 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
            <div className="text-4xl">📝</div>
          </div>
          {article.featured && (
            <Badge className="absolute top-3 md:top-4 left-3 md:left-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs md:text-sm">
              Article vedette
            </Badge>
          )}
          <div className="absolute top-3 md:top-4 right-3 md:right-4">
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-xs md:text-sm">
              {article.category}
            </Badge>
          </div>
        </div>

        <CardContent className="p-4 md:p-6">
          <div className="flex items-center gap-2 md:gap-4 text-xs md:text-sm text-gray-500 mb-3 md:mb-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3 md:w-4 md:h-4" />
              {new Date(article.date).toLocaleDateString("fr-FR")}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 md:w-4 md:h-4" />
              {article.readTime}
            </div>
            <div className="flex items-center gap-1">
              <User className="w-3 h-3 md:w-4 md:h-4" />
              {article.author}
            </div>
          </div>

          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3 group-hover:text-blue-600 transition-colors">
            {article.title}
          </h3>

          <p className="text-gray-600 mb-3 md:mb-4 line-clamp-3 text-sm md:text-base">{article.excerpt}</p>

          <div className="flex flex-wrap gap-1 md:gap-2 mb-3 md:mb-4">
            {article.tags.map((tag: string, idx: number) => (
              <Badge key={idx} variant="outline" className="text-xs">
                <Tag className="w-2 h-2 md:w-3 md:h-3 mr-1" />
                {tag}
              </Badge>
            ))}
          </div>

          <Link href={`/blog/${article.id}`}>
            <Button variant="outline" className="group w-full text-sm md:text-base">
              Lire l'article
              <ArrowRight className="w-3 h-3 md:w-4 md:h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  )
}
