"use client";

import { useEffect, useState } from "react";

type Order = {
  id: number;

  items: {
    quantity: number;
    product: {
      name: string;
      price: number;
    };
  }[];
};

export default function AdminPage() {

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
  }, []);

  const totalRevenue = orders.reduce(
    (sum, order) => {

      return (
        sum +
        order.items.reduce(
          (orderSum, item) =>
            orderSum +
            item.quantity *
              item.product.price,
          0
        )
      );
    },
    0
  );

  const productCounts: Record<
    string,
    number
  > = {};

  orders.forEach((order) => {

    order.items.forEach((item) => {

      const name = item.product.name;

      if (!productCounts[name]) {
        productCounts[name] = 0;
      }

      productCounts[name] += item.quantity;
    });
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-8">

      <h1 className="text-6xl font-black mb-10">
        📊 ADMIN
      </h1>

      <div className="grid md:grid-cols-2 gap-6 mb-10">

        <div className="bg-zinc-800 rounded-3xl p-8">

          <div className="text-2xl text-gray-400 mb-4">
            Incasso Totale
          </div>

          <div className="text-6xl font-black text-green-400">
            € {totalRevenue.toFixed(2)}
          </div>
        </div>

        <div className="bg-zinc-800 rounded-3xl p-8">

          <div className="text-2xl text-gray-400 mb-4">
            Ordini Totali
          </div>

          <div className="text-6xl font-black text-cyan-400">
            {orders.length}
          </div>
        </div>
      </div>

      <div className="bg-zinc-800 rounded-3xl p-8">

        <h2 className="text-4xl font-bold mb-6">
          Prodotti Venduti
        </h2>

        <div className="space-y-3">

          {Object.entries(productCounts).map(
            ([name, quantity]) => (

              <div
                key={name}
                className="flex justify-between text-2xl border-b border-zinc-700 pb-2"
              >
                <span>{name}</span>

                <span className="font-bold">
                  {quantity}
                </span>
              </div>
            )
          )}
        </div>
      </div>

      <button
        onClick={async () => {

          const confirmReset = confirm(
            "Sei sicuro di voler cancellare tutti gli ordini?"
          );

          if (!confirmReset) return;

          await fetch("/api/reset-orders", {
            method: "POST",
          });

          window.location.reload();
        }}
        className="mt-10 w-full bg-red-600 hover:bg-red-500 text-white text-3xl font-black py-5 rounded-2xl"
      >
        RESET ORDINI
      </button>
    </main>
  );
}