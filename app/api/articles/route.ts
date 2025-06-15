import { NextResponse } from "next/server";
import { getArticles, createArticle } from "@/lib/db";
import { z } from "zod";

// Schéma de validation pour la création d'article
const createArticleSchema = z.object({
  titre: z.string().min(1).max(200),
  slug: z
    .string()
    .min(1)
    .max(200)
    .regex(/^[a-z0-9-]+$/),
  contenu: z.string().min(1),
  resume: z.string().optional(),
  imageUrl: z.string().url().optional(),
  imageAlt: z.string().optional(),
  metaDescription: z.string().optional(),
  metaKeywords: z.string().optional(),
  publie: z.boolean().optional(),
  enAvant: z.boolean().optional(),
  datePublication: z.string().datetime().optional(),
  auteur: z.string().min(1),
  categoryId: z.number().int().positive(),
  tagIds: z.array(z.number().int().positive()).optional(),
  tempsLecture: z.number().int().positive().optional(),
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const category = searchParams.get("category");
    const tag = searchParams.get("tag");
    const search = searchParams.get("search");
    const publishedOnly = searchParams.get("publishedOnly") !== "false";

    const result = await getArticles({
      page,
      limit,
      category: category || undefined,
      tag: tag || undefined,
      search: search || undefined,
      publishedOnly,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Erreur lors de la récupération des articles:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des articles" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = createArticleSchema.parse(body);

    const article = await createArticle({
      ...validatedData,
      datePublication: validatedData.datePublication
        ? new Date(validatedData.datePublication)
        : undefined,
    });

    return NextResponse.json(article, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Erreur lors de la création de l'article:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création de l'article" },
      { status: 500 }
    );
  }
}
