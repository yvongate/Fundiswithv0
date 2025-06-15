"use client"
import { useState, useEffect } from "react"
import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  Users,
  Eye,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Clock,
  Globe,
  FileText,
  Settings,
  LogOut,
  Calendar,
  Timer,
} from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import { getArticles, createArticle, updateArticle, deleteArticle, getCategories, type Article } from "@/lib/supabase"

// Interface pour les articles avec programmation
interface ArticleWithScheduling extends Omit<Article, "date_publication"> {
  date_publication: string
  status: "draft" | "published" | "scheduled"
  scheduledDate?: string
  scheduledTime?: string
}

// Données analytics vides (plus de données d'exemple)
const analyticsData = {
  visitors: 0,
  pageViews: 0,
  conversionRate: 0,
  avgSessionDuration: "0m 0s",
  topPages: [],
  recentVisitors: [],
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [articles, setArticles] = useState<ArticleWithScheduling[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState("dashboard")
  const [editingArticle, setEditingArticle] = useState<ArticleWithScheduling | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("fundis-admin-auth")
    if (isLoggedIn === "true") {
      setIsAuthenticated(true)
      loadData()
    }
  }, [])

  // Vérifier les articles programmés toutes les minutes
  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(() => {
        checkScheduledArticles()
      }, 60000) // Vérifier toutes les minutes

      // Vérifier immédiatement au chargement
      checkScheduledArticles()

      return () => clearInterval(interval)
    }
  }, [isAuthenticated, articles])

  // Charger les données depuis Supabase
  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)

      // Charger les articles
      const articlesResult = await getArticles({ publishedOnly: false, limit: 100 })
      const articlesWithScheduling = articlesResult.articles.map((article: Article) => ({
        ...article,
        status: article.publie ? ("published" as const) : ("draft" as const),
        scheduledDate: "",
        scheduledTime: "",
      }))
      setArticles(articlesWithScheduling)

      // Charger les catégories
      const categoriesData = await getCategories()
      setCategories(categoriesData)
    } catch (err) {
      console.error("Erreur lors du chargement des données:", err)
      setError("Erreur lors du chargement des données")
    } finally {
      setLoading(false)
    }
  }

  // Vérifier et publier les articles programmés
  const checkScheduledArticles = async () => {
    const now = new Date()
    const articlesToUpdate: ArticleWithScheduling[] = []

    articles.forEach((article) => {
      if (article.status === "scheduled" && article.scheduledDate && article.scheduledTime) {
        const scheduledDateTime = new Date(`${article.scheduledDate}T${article.scheduledTime}`)
        if (now >= scheduledDateTime) {
          articlesToUpdate.push({
            ...article,
            status: "published",
            publie: true,
            date_publication: article.scheduledDate,
          })
        }
      }
    })

    // Mettre à jour les articles programmés
    for (const article of articlesToUpdate) {
      try {
        await updateArticle(article.id, {
          publie: true,
          date_publication: article.scheduledDate || new Date().toISOString().split("T")[0],
        })
      } catch (err) {
        console.error("Erreur lors de la publication automatique:", err)
      }
    }

    if (articlesToUpdate.length > 0) {
      loadData() // Recharger les données
    }
  }

  // Authentification
  const handleLogin = () => {
    if (password === "jesuisnéleé_avriléàà'") {
      setIsAuthenticated(true)
      localStorage.setItem("fundis-admin-auth", "true")
      loadData()
    } else {
      alert("Mot de passe incorrect")
    }
  }

  // Déconnexion
  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem("fundis-admin-auth")
    setPassword("")
  }

  // Créer un nouvel article
  const createNewArticle = () => {
    const newArticle: ArticleWithScheduling = {
      id: 0, // Sera généré par Supabase
      titre: "",
      slug: "",
      contenu: "",
      resume: "",
      image_url: "",
      image_alt: "",
      meta_description: "",
      meta_keywords: "",
      publie: false,
      en_avant: false,
      date_publication: new Date().toISOString().split("T")[0],
      auteur: "Équipe Fundis",
      category_id: categories[0]?.id || 1,
      temps_lecture: 5,
      created_at: "",
      updated_at: "",
      status: "draft",
      scheduledDate: "",
      scheduledTime: "",
    }
    setEditingArticle(newArticle)
    setIsCreating(true)
  }

  // Générer un slug à partir du titre
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim()
  }

  // Sauvegarder un article
  const saveArticle = async (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
    }

    if (!editingArticle) return

    try {
      setLoading(true)
      setError(null)

      // Générer le slug si vide
      const slug = editingArticle.slug || generateSlug(editingArticle.titre)

      // Déterminer le statut en fonction des choix de l'utilisateur
      const updatedArticle = { ...editingArticle, slug }

      if (editingArticle.scheduledDate && editingArticle.scheduledTime) {
        // Si une date/heure est programmée
        const scheduledDateTime = new Date(`${editingArticle.scheduledDate}T${editingArticle.scheduledTime}`)
        const now = new Date()

        if (scheduledDateTime <= now) {
          // Si la date programmée est dans le passé ou maintenant, publier immédiatement
          updatedArticle.status = "published"
          updatedArticle.publie = true
          updatedArticle.date_publication = editingArticle.scheduledDate
        } else {
          // Sinon, programmer l'article
          updatedArticle.status = "scheduled"
          updatedArticle.publie = false
        }
      } else if (editingArticle.publie) {
        // Publication immédiate
        updatedArticle.status = "published"
        updatedArticle.publie = true
        updatedArticle.date_publication = new Date().toISOString().split("T")[0]
      } else {
        // Brouillon
        updatedArticle.status = "draft"
        updatedArticle.publie = false
      }

      // Préparer les données pour Supabase
      const articleData = {
        titre: updatedArticle.titre,
        slug: updatedArticle.slug,
        contenu: updatedArticle.contenu,
        resume: updatedArticle.resume,
        image_url: updatedArticle.image_url,
        image_alt: updatedArticle.image_alt,
        meta_description: updatedArticle.meta_description,
        meta_keywords: updatedArticle.meta_keywords,
        publie: updatedArticle.publie,
        en_avant: updatedArticle.en_avant,
        date_publication: updatedArticle.date_publication,
        auteur: updatedArticle.auteur,
        category_id: updatedArticle.category_id,
        temps_lecture: updatedArticle.temps_lecture,
      }

      if (isCreating) {
        await createArticle(articleData)
      } else {
        await updateArticle(updatedArticle.id, articleData)
      }

      await loadData() // Recharger les données
      setEditingArticle(null)
      setIsCreating(false)
    } catch (err) {
      console.error("Erreur lors de la sauvegarde:", err)
      setError("Erreur lors de la sauvegarde de l'article")
    } finally {
      setLoading(false)
    }
  }

  // Supprimer un article
  const handleDeleteArticle = async (id: number) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet article ?")) {
      try {
        setLoading(true)
        await deleteArticle(id)
        await loadData()
      } catch (err) {
        console.error("Erreur lors de la suppression:", err)
        setError("Erreur lors de la suppression de l'article")
      } finally {
        setLoading(false)
      }
    }
  }

  // Publier immédiatement un article
  const publishNow = async (id: number) => {
    try {
      setLoading(true)
      await updateArticle(id, {
        publie: true,
        date_publication: new Date().toISOString().split("T")[0],
      })
      await loadData()
    } catch (err) {
      console.error("Erreur lors de la publication:", err)
      setError("Erreur lors de la publication de l'article")
    } finally {
      setLoading(false)
    }
  }

  // Dépublier un article
  const unpublishArticle = async (id: number) => {
    try {
      setLoading(true)
      await updateArticle(id, {
        publie: false,
      })
      await loadData()
    } catch (err) {
      console.error("Erreur lors de la dépublication:", err)
      setError("Erreur lors de la dépublication de l'article")
    } finally {
      setLoading(false)
    }
  }

  // Obtenir le badge de statut
  const getStatusBadge = (article: ArticleWithScheduling) => {
    if (article.publie) {
      return (
        <Badge className="bg-green-100 text-green-800 border-green-300 font-medium">
          <Globe className="w-3 h-3 mr-1" />
          Publié
        </Badge>
      )
    } else if (article.status === "scheduled") {
      return (
        <Badge className="bg-blue-100 text-blue-800 border-blue-300 font-medium">
          <Timer className="w-3 h-3 mr-1" />
          Programmé
        </Badge>
      )
    } else {
      return (
        <Badge className="bg-gray-100 text-gray-800 border-gray-300 font-medium">
          <FileText className="w-3 h-3 mr-1" />
          Brouillon
        </Badge>
      )
    }
  }

  // Obtenir les statistiques des articles
  const getArticleStats = () => {
    const published = articles.filter((a) => a.publie).length
    const scheduled = articles.filter((a) => a.status === "scheduled").length
    const drafts = articles.filter((a) => !a.publie && a.status !== "scheduled").length
    return { published, scheduled, drafts, total: articles.length }
  }

  const stats = getArticleStats()

  // Page de connexion
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl p-8 shadow-lg max-w-md w-full border border-gray-200"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg overflow-hidden border border-gray-200">
              <Image
                src="/images/logosansarriere.png"
                alt="Logo Fundis"
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Administration Fundis</h1>
            <p className="text-gray-600">Accès réservé aux administrateurs</p>
          </div>

          <div className="space-y-4">
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleLogin()}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Button onClick={handleLogin} className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white">
              Se connecter
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Admin */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-lg overflow-hidden border border-gray-200">
                <Image
                  src="/images/logosansarriere.png"
                  alt="Logo Fundis"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Administration Fundis</h1>
            </div>
            <Button onClick={handleLogout} variant="outline" size="sm" className="text-gray-700 border-gray-300">
              <LogOut className="w-4 h-4 mr-2" />
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      {/* Messages d'erreur */}
      {error && (
        <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
          {error}
          <Button
            onClick={() => setError(null)}
            variant="ghost"
            size="sm"
            className="ml-2 text-red-600 hover:text-red-800"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm h-screen sticky top-0">
          <nav className="p-4 space-y-2">
            {[
              { id: "dashboard", label: "Tableau de bord", icon: BarChart3 },
              { id: "articles", label: "Articles", icon: FileText },
              { id: "scheduled", label: "Articles programmés", icon: Timer },
              { id: "analytics", label: "Analytics", icon: TrendingUp },
              { id: "settings", label: "Paramètres", icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors font-medium ${
                  activeTab === item.id
                    ? "bg-gray-100 text-gray-900 border border-gray-200"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
                {item.id === "scheduled" && stats.scheduled > 0 && (
                  <Badge className="ml-auto bg-blue-600 text-white text-xs font-bold">{stats.scheduled}</Badge>
                )}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {loading && (
            <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
                  <span className="text-gray-900 font-medium">Chargement...</span>
                </div>
              </div>
            </div>
          )}

          {/* Dashboard */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Tableau de bord</h2>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Visiteurs</p>
                        <p className="text-2xl font-bold text-gray-900">{analyticsData.visitors.toLocaleString()}</p>
                      </div>
                      <Users className="w-8 h-8 text-blue-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Pages vues</p>
                        <p className="text-2xl font-bold text-gray-900">{analyticsData.pageViews.toLocaleString()}</p>
                      </div>
                      <Eye className="w-8 h-8 text-green-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Taux de conversion</p>
                        <p className="text-2xl font-bold text-gray-900">{analyticsData.conversionRate}%</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-purple-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Durée moyenne</p>
                        <p className="text-2xl font-bold text-gray-900">{analyticsData.avgSessionDuration}</p>
                      </div>
                      <Clock className="w-8 h-8 text-orange-500" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Articles Stats */}
              <div className="grid lg:grid-cols-4 gap-6">
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Articles publiés</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.published}</p>
                      </div>
                      <Globe className="w-8 h-8 text-green-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Articles programmés</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.scheduled}</p>
                      </div>
                      <Timer className="w-8 h-8 text-blue-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Brouillons</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.drafts}</p>
                      </div>
                      <FileText className="w-8 h-8 text-gray-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total articles</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                      </div>
                      <BarChart3 className="w-8 h-8 text-purple-500" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Message si pas de données */}
              {analyticsData.topPages.length === 0 && (
                <Card className="bg-white border border-gray-200 shadow-sm">
                  <CardContent className="p-12 text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">
                      Connectez Google Analytics pour voir les statistiques détaillées
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Articles Management */}
          {activeTab === "articles" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Gestion des articles</h2>
                <Button
                  onClick={createNewArticle}
                  className="bg-gradient-to-r from-gray-800 to-gray-900 text-white font-medium"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nouvel article
                </Button>
              </div>

              {/* Articles List */}
              <div className="space-y-4">
                {articles.map((article) => (
                  <Card key={article.id} className="bg-white border border-gray-200 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg text-gray-900">
                              {article.titre || "Article sans titre"}
                            </h3>
                            {getStatusBadge(article)}
                            {article.en_avant && (
                              <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300 font-medium">
                                Vedette
                              </Badge>
                            )}
                          </div>
                          <p className="text-gray-700 mb-2 font-medium">{article.resume}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-600 font-medium">
                            <span>ID: {article.id}</span>
                            <span>{new Date(article.date_publication).toLocaleDateString("fr-FR")}</span>
                            <span>{article.temps_lecture} min</span>
                            {article.status === "scheduled" && article.scheduledDate && article.scheduledTime && (
                              <span className="text-blue-700 font-semibold">
                                📅{" "}
                                {new Date(`${article.scheduledDate}T${article.scheduledTime}`).toLocaleString("fr-FR")}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {!article.publie && (
                            <Button
                              onClick={() => publishNow(article.id)}
                              className="bg-green-600 hover:bg-green-700 text-white font-medium"
                              size="sm"
                            >
                              <Globe className="w-4 h-4 mr-1" />
                              Publier
                            </Button>
                          )}
                          {article.publie && (
                            <Button
                              onClick={() => unpublishArticle(article.id)}
                              className="bg-orange-600 hover:bg-orange-700 text-white font-medium"
                              size="sm"
                            >
                              <X className="w-4 h-4 mr-1" />
                              Dépublier
                            </Button>
                          )}
                          <Button
                            onClick={() => setEditingArticle(article)}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-medium"
                            size="sm"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteArticle(article.id)}
                            className="bg-red-600 hover:bg-red-700 text-white font-medium"
                            size="sm"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {articles.length === 0 && !loading && (
                  <Card className="bg-white border border-gray-200 shadow-sm">
                    <CardContent className="p-12 text-center">
                      <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium mb-4">Aucun article créé pour le moment.</p>
                      <Button
                        onClick={createNewArticle}
                        className="bg-gradient-to-r from-gray-800 to-gray-900 text-white font-medium"
                      >
                        Créer votre premier article
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}

          {/* Scheduled Articles */}
          {activeTab === "scheduled" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Articles programmés</h2>

              <div className="space-y-4">
                {articles
                  .filter((article) => article.status === "scheduled")
                  .map((article) => (
                    <Card key={article.id} className="bg-white border border-gray-200 shadow-sm">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg text-gray-900">{article.titre}</h3>
                              <Badge className="bg-blue-100 text-blue-800 border-blue-300 font-medium">
                                <Timer className="w-3 h-3 mr-1" />
                                Programmé
                              </Badge>
                            </div>
                            <p className="text-gray-700 mb-2 font-medium">{article.resume}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-600 font-medium">
                              <span>ID: {article.id}</span>
                              <span className="text-blue-700 font-semibold">
                                📅 Publication prévue le{" "}
                                {new Date(`${article.scheduledDate}T${article.scheduledTime}`).toLocaleString("fr-FR")}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              onClick={() => publishNow(article.id)}
                              className="bg-green-600 hover:bg-green-700 text-white font-medium"
                              size="sm"
                            >
                              <Globe className="w-4 h-4 mr-1" />
                              Publier maintenant
                            </Button>
                            <Button
                              onClick={() => setEditingArticle(article)}
                              className="bg-blue-600 hover:bg-blue-700 text-white font-medium"
                              size="sm"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                {articles.filter((article) => article.status === "scheduled").length === 0 && (
                  <Card className="bg-white border border-gray-200 shadow-sm">
                    <CardContent className="p-12 text-center">
                      <Timer className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium">Aucun article programmé pour le moment.</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}

          {/* Analytics */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Analytics détaillées</h2>

              <Card className="bg-white border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900">Configuration Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2 text-gray-900">Connectez Google Analytics</h3>
                    <p className="text-gray-600 mb-4 font-medium">
                      Pour voir les statistiques détaillées de votre site, connectez votre compte Google Analytics.
                    </p>
                    <Button className="bg-gradient-to-r from-gray-800 to-gray-900 text-white font-medium">
                      Configurer Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Settings */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Paramètres</h2>

              <Card className="bg-white border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-gray-900">Configuration du site</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-900">Nom du site</label>
                    <input
                      type="text"
                      defaultValue="Fundis"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-900">Description</label>
                    <textarea
                      defaultValue="Agence de création de sites web et SEO"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg h-24 text-gray-900 font-medium"
                    />
                  </div>
                  <Button className="bg-gradient-to-r from-gray-800 to-gray-900 text-white font-medium">
                    Sauvegarder
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>

      {/* Modal d'édition d'article avec programmation */}
      {editingArticle && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">
                  {isCreating ? "Créer un article" : "Modifier l'article"}
                </h3>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={(e) => saveArticle(e)}
                    className="bg-gradient-to-r from-gray-800 to-gray-900 text-white font-medium"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Sauvegarder
                  </Button>
                  <Button
                    onClick={() => {
                      setEditingArticle(null)
                      setIsCreating(false)
                    }}
                    className="border-gray-300 text-gray-700 font-medium"
                    variant="outline"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">Titre *</label>
                  <input
                    type="text"
                    value={editingArticle.titre}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        titre: e.target.value,
                        slug: generateSlug(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                    placeholder="Titre de l'article"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">Slug</label>
                  <input
                    type="text"
                    value={editingArticle.slug}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        slug: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                    placeholder="url-de-l-article"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">Catégorie</label>
                  <select
                    value={editingArticle.category_id}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        category_id: Number.parseInt(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.nom}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">Temps de lecture (minutes)</label>
                  <input
                    type="number"
                    value={editingArticle.temps_lecture || 5}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        temps_lecture: Number.parseInt(e.target.value) || 5,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                    min="1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">Résumé</label>
                <textarea
                  value={editingArticle.resume || ""}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      resume: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg h-24 text-gray-900 font-medium"
                  placeholder="Résumé de l'article (affiché dans les listes)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">Contenu *</label>
                <textarea
                  value={editingArticle.contenu}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      contenu: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg h-64 text-gray-900 font-medium"
                  placeholder="Contenu complet de l'article (Markdown supporté)"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">URL de l'image</label>
                  <input
                    type="url"
                    value={editingArticle.image_url || ""}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        image_url: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">Alt text de l'image</label>
                  <input
                    type="text"
                    value={editingArticle.image_alt || ""}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        image_alt: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                    placeholder="Description de l'image"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">Meta description</label>
                  <textarea
                    value={editingArticle.meta_description || ""}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        meta_description: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg h-20 text-gray-900 font-medium"
                    placeholder="Description pour les moteurs de recherche (155 caractères max)"
                    maxLength={155}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">Mots-clés</label>
                  <input
                    type="text"
                    value={editingArticle.meta_keywords || ""}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        meta_keywords: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                    placeholder="SEO, web, marketing (séparés par des virgules)"
                  />
                </div>
              </div>

              {/* Section de programmation */}
              <div className="border-t pt-6">
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900">
                  <Calendar className="w-5 h-5" />
                  Programmation de publication
                </h4>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-900">Date de publication</label>
                    <input
                      type="date"
                      value={editingArticle.scheduledDate || ""}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          scheduledDate: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                      min={new Date().toISOString().split("T")[0]}
                    />
                    <p className="text-xs text-gray-600 mt-1 font-medium">
                      Laissez vide pour publier immédiatement ou sauvegarder en brouillon
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-900">Heure de publication</label>
                    <input
                      type="time"
                      value={editingArticle.scheduledTime || ""}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          scheduledTime: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 font-medium"
                    />
                    <p className="text-xs text-gray-600 mt-1 font-medium">Heure de publication (optionnel)</p>
                  </div>
                </div>

                {editingArticle.scheduledDate && editingArticle.scheduledTime && (
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-blue-800 font-semibold">
                      📅 Cet article sera publié automatiquement le{" "}
                      {new Date(`${editingArticle.scheduledDate}T${editingArticle.scheduledTime}`).toLocaleString(
                        "fr-FR",
                      )}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingArticle.en_avant}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        en_avant: e.target.checked,
                      })
                    }
                    className="rounded"
                  />
                  <span className="text-gray-900 font-medium">Article vedette</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingArticle.publie}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        publie: e.target.checked,
                      })
                    }
                    className="rounded"
                    disabled={!!(editingArticle.scheduledDate && editingArticle.scheduledTime)}
                  />
                  <span className="text-gray-900 font-medium">Publier immédiatement</span>
                  {editingArticle.scheduledDate && editingArticle.scheduledTime && (
                    <span className="text-xs text-gray-600 font-medium">(désactivé car programmé)</span>
                  )}
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
