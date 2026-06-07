import { prisma } from "@/lib/prisma";

export async function POST() {
  try {

    // Cancella order items
    await prisma.orderItem.deleteMany();

    // Cancella ordini
    await prisma.order.deleteMany();

    // Reset AUTOINCREMENT SQLite
    await prisma.$executeRawUnsafe(
      `DELETE FROM sqlite_sequence WHERE name='Order';`
    );

    return Response.json({
      success: true,
    });

  } catch (error) {

    console.error(error);

    return Response.json(
      {
        error: "Errore reset",
      },
      {
        status: 500,
      }
    );
  }
}