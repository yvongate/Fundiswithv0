import { createClient } from "@supabase/supabase-js";

// Configuration Supabase avec variables d'environnement
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://gjkjlqiczjdjxpnarakv.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdqa2pscWljempkanhwbmFyYWt2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk2MDMxMTIsImV4cCI6MjA2NTE3OTExMn0.NVRNFTRTPBL-v0x_Sr_Vg01-ZNAf5rQ1Gks8JqPKvFQ";

// Client Supabase côté client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types pour la base de données
export interface Article {
  id: number;
  titre: string;
  slug: string;
  contenu: string;
  resume?: string;
  image_url?: string;
  image_alt?: string;
  meta_description?: string;
  meta_keywords?: string;
  publie: boolean;
  en_avant: boolean;
  date_publication: string;
  auteur: string;
  category_id: number;
  temps_lecture?: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  nom: string;
  slug: string;
  description?: string;
  ordre: number;
  created_at: string;
  updated_at: string;
}

export interface Tag {
  id: number;
  nom: string;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: number;
  contenu: string;
  nom: string;
  email: string;
  site_web?: string;
  approuve: boolean;
  article_id: number;
  parent_id?: number;
  created_at: string;
  updated_at: string;
}

// Fonctions utilitaires pour les articles
export async function getArticles(
  options: {
    page?: number;
    limit?: number;
    category?: string;
    tag?: string;
    search?: string;
    publishedOnly?: boolean;
  } = {}
) {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      tag,
      search,
      publishedOnly = true,
    } = options;

    let query = supabase.from("articles").select(`
        *,
        categories:category_id(nom, slug),
        article_tags(tags(nom, slug))
      `);

    if (publishedOnly) {
      query = query.eq("publie", true);
    }

    if (category) {
      query = query.eq("categories.slug", category);
    }

    if (search) {
      query = query.or(`titre.ilike.%${search}%,contenu.ilike.%${search}%`);
    }

    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error, count } = await query
      .order("date_publication", { ascending: false })
      .range(from, to);

    if (error) throw error;

    return {
      articles: data || [],
      total: count || 0,
      page,
      totalPages: Math.ceil((count || 0) / limit),
    };
  } catch (error) {
    console.error("Erreur lors de la récupération des articles:", error);
    return {
      articles: [],
      total: 0,
      page: 1,
      totalPages: 0,
    };
  }
}

export async function getArticleBySlug(slug: string) {
  try {
    const { data, error } = await supabase
      .from("articles")
      .select(
        `
        *,
        categories:category_id(nom, slug),
        article_tags(tags(nom, slug)),
        comments:commentaires(*)
      `
      )
      .eq("slug", slug)
      .eq("publie", true)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Erreur lors de la récupération de l'article:", error);
    return null;
  }
}

export async function createArticle(article: Partial<Article>) {
  try {
    const { data, error } = await supabase
      .from("articles")
      .insert([article])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Erreur lors de la création de l'article:", error);
    throw error;
  }
}

export async function updateArticle(id: number, updates: Partial<Article>) {
  try {
    const { data, error } = await supabase
      .from("articles")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Erreur lors de la mise à jour de l'article:", error);
    throw error;
  }
}

export async function deleteArticle(id: number) {
  try {
    const { error } = await supabase.from("articles").delete().eq("id", id);

    if (error) throw error;
  } catch (error) {
    console.error("Erreur lors de la suppression de l'article:", error);
    throw error;
  }
}

// Fonctions pour les commentaires
export async function createComment(comment: Partial<Comment>) {
  try {
    const { data, error } = await supabase
      .from("commentaires")
      .insert([comment])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Erreur lors de la création du commentaire:", error);
    throw error;
  }
}

export async function approveComment(id: number) {
  try {
    const { data, error } = await supabase
      .from("commentaires")
      .update({ approuve: true })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Erreur lors de l'approbation du commentaire:", error);
    throw error;
  }
}

export async function deleteComment(id: number) {
  try {
    const { error } = await supabase.from("commentaires").delete().eq("id", id);

    if (error) throw error;
  } catch (error) {
    console.error("Erreur lors de la suppression du commentaire:", error);
    throw error;
  }
}

// Fonctions pour les catégories
export async function getCategories() {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("ordre", { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("Erreur lors de la récupération des catégories:", error);
    return [];
  }
}

// Fonctions pour les tags
export async function getTags() {
  try {
    const { data, error } = await supabase
      .from("tags")
      .select("*")
      .order("nom", { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("Erreur lors de la récupération des tags:", error);
    return [];
  }
}
