import { NextResponse } from "next/server";
import { prisma, createComment } from "@/lib/db";
import { z } from "zod";

// Schéma de validation pour la création de commentaire
const commentSchema = z.object({
  contenu: z.string().min(1).max(1000),
  nom: z.string().min(1).max(100),
  email: z.string().email(),
  siteWeb: z.string().url().optional(),
  parentId: z.number().int().positive().optional(),
});

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const article = await prisma.article.findUnique({
      where: { slug: params.slug },
      select: { id: true },
    });

    if (!article) {
      return NextResponse.json(
        { error: "Article non trouvé" },
        { status: 404 }
      );
    }

    const comments = await prisma.commentaire.findMany({
      where: {
        articleId: article.id,
        approuve: true,
        parentId: null, // On ne récupère que les commentaires parents
      },
      include: {
        reponses: {
          where: { approuve: true },
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(comments);
  } catch (error) {
    console.error("Erreur lors de la récupération des commentaires:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération des commentaires" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const article = await prisma.article.findUnique({
      where: { slug: params.slug },
      select: { id: true },
    });

    if (!article) {
      return NextResponse.json(
        { error: "Article non trouvé" },
        { status: 404 }
      );
    }

    const body = await request.json();
    const validatedData = commentSchema.parse(body);

    // Si c'est une réponse, vérifier que le commentaire parent existe
    if (validatedData.parentId) {
      const parentComment = await prisma.commentaire.findUnique({
        where: {
          id: validatedData.parentId,
          articleId: article.id,
        },
      });

      if (!parentComment) {
        return NextResponse.json(
          { error: "Commentaire parent non trouvé" },
          { status: 404 }
        );
      }
    }

    const comment = await createComment({
      ...validatedData,
      articleId: article.id,
    });

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Erreur lors de la création du commentaire:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création du commentaire" },
      { status: 500 }
    );
  }
}
