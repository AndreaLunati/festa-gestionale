"use client";

import { useEffect, useState } from "react";

type Order = {
  id: number;

  foodDone: boolean;
  drinkDone: boolean;

  items: {
    quantity: number;

    product: {
      name: string;
      type: string;
    };
  }[];
};

export default function StoricoPage() {

  const [orders, setOrders] = useState<Order[]>([]);

  async function loadOrders() {

    const res = await fetch(
      "/api/orders/list"
    );

    const data = await res.json();

    setOrders(data);
  }

  useEffect(() => {

    loadOrders();

    const interval = setInterval(() => {
      loadOrders();
    }, 3000);

    return () => clearInterval(interval);

  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-8">

      <h1 className="text-6xl font-black mb-10">
        📜 STORICO ORDINI
      </h1>

      <div className="space-y-6">

        {orders.map((order) => {

          const completed =
            order.foodDone === true &&
            order.drinkDone === true;

          return (
            <div
              key={order.id}
              className={`rounded-3xl p-8 border-4 ${
                completed
                  ? "bg-green-950 border-green-600"
                  : "bg-zinc-800 border-yellow-500"
              }`}
            >

              {/* HEADER */}
              <div className="flex justify-between items-center mb-6">

                <div className="text-5xl font-black">
                  #{order.id}
                </div>

                <div
                  className={`text-2xl font-bold ${
                    completed
                      ? "text-green-400"
                      : "text-yellow-400"
                  }`}
                >
                  {completed
                    ? "COMPLETATO"
                    : "IN LAVORAZIONE"}
                </div>
              </div>

              {/* ITEMS */}
              <div className="space-y-3 mb-6">

                {order.items.map(
                  (item, index) => (

                    <div
                      key={index}
                      className="flex justify-between bg-zinc-900 rounded-2xl p-4"
                    >

                      <div className="text-2xl font-bold">
                        {item.product.name}
                      </div>

                      <div className="text-3xl font-black">
                        x{item.quantity}
                      </div>
                    </div>
                  )
                )}
              </div>

              {/* STATUS */}
              <div className="grid md:grid-cols-2 gap-4">

                <div
                  className={`rounded-2xl p-4 text-center text-2xl font-bold ${
                    order.foodDone
                      ? "bg-green-700"
                      : "bg-red-700"
                  }`}
                >
                  🍔 Cucina:{" "}
                  {order.foodDone
                    ? "Completa"
                    : "Da fare"}
                </div>

                <div
                  className={`rounded-2xl p-4 text-center text-2xl font-bold ${
                    order.drinkDone
                      ? "bg-green-700"
                      : "bg-red-700"
                  }`}
                >
                  🍺 Bar:{" "}
                  {order.drinkDone
                    ? "Completo"
                    : "Da fare"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}