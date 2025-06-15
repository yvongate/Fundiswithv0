"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { ArticleCard } from "./article-card"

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
  status: string
}

interface ArticleFilterProps {
  articles: Article[]
  categories: string[]
}

export function ArticleFilter({ articles, categories }: ArticleFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === "Tous" || article.category === selectedCategory
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const regularArticles = filteredArticles.filter((article) => !article.featured)

  return (
    <>
      {/* Search and Filters */}
      <div className="max-w-4xl mx-auto">
        {/* Search Bar */}
        <div className="relative mb-6 md:mb-8">
          <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un article..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 md:pl-12 pr-4 py-3 md:py-4 rounded-xl md:rounded-2xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 text-base md:text-lg"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-medium transition-all duration-300 text-sm md:text-base ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-gray-900 to-black text-white shadow-lg"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:shadow-md"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="mt-12">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4">Tous nos articles</h2>
          <p className="text-gray-600 text-base md:text-lg">
            {filteredArticles.length} article{filteredArticles.length > 1 ? "s" : ""} trouvé
            {filteredArticles.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {regularArticles.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12 md:py-16">
            <p className="text-gray-500 text-base md:text-lg">Aucun article trouvé pour cette recherche.</p>
          </div>
        )}
      </div>
    </>
  )
}
