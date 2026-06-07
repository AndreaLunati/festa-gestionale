"use client";

import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  type: string;
};

type CartItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();

    setProducts(data);
  }

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id
      );

      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ];
    });
  }

  function removeFromCart(productId: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  async function sendOrder() {

  if (cart.length === 0) return;

  const res = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      items: cart,
    }),
  });

  const data = await res.json();

  setCart([]);

  alert(
    `ORDINE #${data.id} INVIATO`
  );
}

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const drinks = products.filter(
    (p) => p.type === "drink"
  );

  const foods = products.filter(
    (p) => p.type === "food"
  );

  return (
    <main className="min-h-screen bg-black text-white p-4">
      <h1 className="text-5xl font-bold mb-8">
        CASSA FESTA
      </h1>

      {/* BEVANDE */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-4 text-blue-400">
          🥤 BEVANDE
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {drinks.map((product) => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              className="bg-blue-700 hover:bg-blue-600 rounded-xl p-4 text-left transition"
            >
              <div className="text-2xl font-bold">
                {product.name}
              </div>

              <div className="text-lg mt-2">
                € {product.price.toFixed(2)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* CIBO */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-4 text-orange-400">
          🍔 CIBO
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {foods.map((product) => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              className="bg-orange-700 hover:bg-orange-600 rounded-xl p-4 text-left transition"
            >
              <div className="text-2xl font-bold">
                {product.name}
              </div>

              <div className="text-lg mt-2">
                € {product.price.toFixed(2)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ORDINE */}
      <div className="bg-zinc-900 rounded-2xl p-6">
        <h2 className="text-4xl font-bold mb-6">
          Ordine
        </h2>

        <div className="space-y-3 mb-6">
          {cart.length === 0 && (
            <div className="text-zinc-400">
              Nessun prodotto
            </div>
          )}

          {cart.map((item) => (
            <div
              key={item.productId}
              className="flex items-center justify-between bg-zinc-800 rounded-xl p-4"
            >
              <div className="text-2xl">
                {item.quantity}x {item.name}
              </div>

              <div className="flex items-center gap-3">
                <div className="text-xl">
                  €
                  {(
                    item.price * item.quantity
                  ).toFixed(2)}
                </div>

                <button
                  onClick={() =>
                    removeFromCart(
                      item.productId
                    )
                  }
                  className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg"
                >
                  -
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-5xl font-bold mb-6">
          Totale: € {total.toFixed(2)}
        </div>

        <button
          onClick={sendOrder}
          className="w-full bg-green-600 hover:bg-green-500 text-white text-3xl font-bold py-5 rounded-2xl"
        >
          INVIA ORDINE
        </button>
      </div>
    </main>
  );
}