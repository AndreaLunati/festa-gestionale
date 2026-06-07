"use client";

import { useEffect, useState } from "react";

type Order = {
  id: number;
  foodDone: boolean;

  items: {
    quantity: number;
    product: {
      name: string;
      type: string;
    };
  }[];
};

export default function CucinaPage() {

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
    }, 2000);

    return () => clearInterval(interval);

  }, []);

  const pendingOrders = orders.filter(
    (order) => order.foodDone !== true
  );

  // CONTATORI
  const foodCounts: Record<
    string,
    number
  > = {};

  pendingOrders.forEach((order) => {

    order.items.forEach((item) => {

      if (item.product.type === "food") {

        const name = item.product.name;

        if (!foodCounts[name]) {
          foodCounts[name] = 0;
        }

        foodCounts[name] += item.quantity;
      }
    });
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-8">

      <h1 className="text-7xl font-black mb-8">
        🍔 CUCINA
      </h1>

      {/* CONTATORI */}
      <div className="bg-zinc-800 rounded-3xl p-6 mb-8">

        <h2 className="text-3xl font-bold mb-4">
          Da preparare
        </h2>

        <div className="space-y-2 text-2xl">

          {Object.entries(foodCounts).map(
            ([name, quantity]) => (

              <div
                key={name}
                className="flex justify-between"
              >
                <span>{name}</span>

                <span className="font-black text-orange-400">
                  {quantity}
                </span>
              </div>
            )
          )}
        </div>
      </div>

      {/* ORDINI */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {pendingOrders.map((order) => {

          const foods = order.items.filter(
            (item) =>
              item.product.type === "food"
          );

          if (foods.length === 0) return null;

          return (
            <div
              key={order.id}
              className="bg-zinc-800 rounded-3xl p-8"
            >

              <div className="text-6xl font-black text-orange-400 mb-8">
                #{order.id}
              </div>

              <div className="space-y-4 mb-8">

                {foods.map((item, index) => (

                  <div
                    key={index}
                    className="bg-zinc-700 rounded-2xl p-4 flex justify-between"
                  >
                    <div className="text-3xl font-bold">
                      {item.product.name}
                    </div>

                    <div className="text-4xl font-black text-orange-400">
                      x{item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={async () => {

                  await fetch(
                    "/api/orders/food-done",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type":
                          "application/json",
                      },
                      body: JSON.stringify({
                        orderId: order.id,
                      }),
                    }
                  );

                  loadOrders();
                }}
                className="w-full bg-green-600 hover:bg-green-500 text-white text-3xl font-black py-5 rounded-2xl"
              >
                COMPLETATO
              </button>
            </div>
          );
        })}
      </div>
    </main>
  );
}