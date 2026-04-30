"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, increase, decrease, removeFromCart, total } = useCart();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Cart</h1>

      {items.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <Link href="/products">
            <button className="bg-blue-600 text-white px-6 py-2 rounded">
              Browse Products
            </button>
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((i) => (
              <div
                key={i.id}
                className="flex items-center justify-between border rounded-lg p-4 shadow-sm"
              >
                {/* Product Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={i.image || "/placeholder.png"}
                    alt={i.name}
                    className="w-20 h-20 object-cover rounded"
                  />

                  <div>
                    <h2 className="font-semibold text-lg">{i.name}</h2>
                    <p className="text-gray-500 text-sm">
                      Price: ₹{i.price}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => decrease(i.id)}
                        className="px-3 py-1 border rounded hover:bg-gray-100"
                      >
                        -
                      </button>

                      <span className="font-medium">{i.qty}</span>

                      <button
                        onClick={() => increase(i.id)}
                        className="px-3 py-1 border rounded hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Section */}
                <div className="text-right">
                  <p className="font-semibold mb-2">
                    ₹{i.price * i.qty}
                  </p>

                  <button
                    onClick={() => removeFromCart(i.id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Total Section */}
          <div className="mt-8 border-t pt-6 flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              Total: ₹{total}
            </h2>

            <Link href="/checkout">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}