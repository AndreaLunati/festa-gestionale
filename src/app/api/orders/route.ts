import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {

  const body = await req.json();

  const order = await prisma.order.create({
    data: {
      foodDone: false,
      drinkDone: false,

      items: {
        create: body.items.map((item: any) => ({
          quantity: item.quantity,

          product: {
            connect: {
              id: item.productId,
            },
          },
        })),
      },
    },
  });

  return NextResponse.json(order);
}