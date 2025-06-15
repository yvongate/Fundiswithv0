import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

// Schéma de validation pour la mise à jour de tag
const updateTagSchema = z.object({
  nom: z.string().min(1).max(50).optional(),
  slug: z
    .string()
    .min(1)
    .max(50)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
});

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const tag = await prisma.tag.findUnique({
      where: { slug: params.slug },
      include: {
        _count: {
          select: { articles: true },
        },
        articles: {
          where: { publie: true },
          orderBy: { datePublication: "desc" },
          take: 10,
          select: {
            id: true,
            titre: true,
            slug: true,
            resume: true,
            imageUrl: true,
            datePublication: true,
          },
        },
      },
    });

    if (!tag) {
      return NextResponse.json({ error: "Tag non trouvé" }, { status: 404 });
    }

    return NextResponse.json(tag);
  } catch (error) {
    console.error("Erreur lors de la récupération du tag:", error);
    return NextResponse.json(
      { error: "Erreur lors de la récupération du tag" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const tag = await prisma.tag.findUnique({
      where: { slug: params.slug },
    });

    if (!tag) {
      return NextResponse.json({ error: "Tag non trouvé" }, { status: 404 });
    }

    const body = await request.json();
    const validatedData = updateTagSchema.parse(body);

    const updatedTag = await prisma.tag.update({
      where: { id: tag.id },
      data: validatedData,
    });

    return NextResponse.json(updatedTag);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Erreur lors de la mise à jour du tag:", error);
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour du tag" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const tag = await prisma.tag.findUnique({
      where: { slug: params.slug },
      include: {
        _count: {
          select: { articles: true },
        },
      },
    });

    if (!tag) {
      return NextResponse.json({ error: "Tag non trouvé" }, { status: 404 });
    }

    // On peut supprimer un tag même s'il a des articles
    // car la relation est many-to-many
    await prisma.tag.delete({
      where: { id: tag.id },
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Erreur lors de la suppression du tag:", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression du tag" },
      { status: 500 }
    );
  }
}
