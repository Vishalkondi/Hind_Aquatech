import { prisma } from "@/lib/prisma";

// ✅ GET ONE
export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  return Response.json(
    await prisma.product.findUnique({
      where: { slug: params.slug },
    })
  );
}

// ✅ UPDATE
export async function PUT(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const body = await req.json();

  return Response.json(
    await prisma.product.update({
      where: { slug: params.slug },
      data: body,
    })
  );
}

// ✅ DELETE
export async function DELETE(
  req: Request,
  { params }: { params: { slug: string } }
) {
  await prisma.product.delete({
    where: { slug: params.slug },
  });

  return Response.json({ message: "Deleted" });
}