import { prisma } from "@/lib/prisma";

export async function GET() {

  const orders = await prisma.order.findMany({
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },

    orderBy: {
      id: "desc",
    },
  });

  return Response.json(orders);
}