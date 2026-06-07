import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const updatedOrder = await prisma.order.update({
      where: {
        id: body.orderId,
      },
      data: {
        drinkDone: true,
      },
    });

    return Response.json(updatedOrder);

  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Errore server" },
      { status: 500 }
    );
  }
}