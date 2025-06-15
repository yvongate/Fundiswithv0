import { NextResponse } from "next/server";
import { prisma, approveComment, deleteComment } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: { slug: string; id: string } }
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

    const commentId = parseInt(params.id);
    if (isNaN(commentId)) {
      return NextResponse.json(
        { error: "ID de commentaire invalide" },
        { status: 400 }
      );
    }

    const comment = await prisma.commentaire.findUnique({
      where: {
        id: commentId,
        articleId: article.id,
      },
    });

    if (!comment) {
      return NextResponse.json(
        { error: "Commentaire non trouvé" },
        { status: 404 }
      );
    }

    const updatedComment = await approveComment(commentId);
    return NextResponse.json(updatedComment);
  } catch (error) {
    console.error("Erreur lors de l'approbation du commentaire:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'approbation du commentaire" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { slug: string; id: string } }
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

    const commentId = parseInt(params.id);
    if (isNaN(commentId)) {
      return NextResponse.json(
        { error: "ID de commentaire invalide" },
        { status: 400 }
      );
    }

    const comment = await prisma.commentaire.findUnique({
      where: {
        id: commentId,
        articleId: article.id,
      },
      include: {
        _count: {
          select: { reponses: true },
        },
      },
    });

    if (!comment) {
      return NextResponse.json(
        { error: "Commentaire non trouvé" },
        { status: 404 }
      );
    }

    // Si le commentaire a des réponses, on ne peut pas le supprimer
    if (comment._count.reponses > 0) {
      return NextResponse.json(
        { error: "Impossible de supprimer un commentaire ayant des réponses" },
        { status: 400 }
      );
    }

    await deleteComment(commentId);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Erreur lors de la suppression du commentaire:", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression du commentaire" },
      { status: 500 }
    );
  }
}
