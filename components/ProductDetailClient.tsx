"use client";

import { useState } from "react";

export default function ProductDetailClient({ product }: any) {
  const [tab, setTab] = useState("description");

  // ✅ Safety check
  if (!product) {
    return (
      <div className="p-10 text-center text-red-500">
        Product not found
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        {product.name}
      </h1>

      {/* IMAGE */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full max-w-md rounded-lg mb-6"
      />

      {/* TABS */}
      <div className="bg-white rounded-xl shadow-md border p-6 mb-8">

        <div className="flex gap-6 border-b pb-3 mb-4">
          {["description", "specifications", "applications"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`capitalize pb-2 font-semibold ${
                tab === t
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="text-gray-800">

          {tab === "description" && (
            <p>
              {product?.description ||
                "High-quality water purification system."}
            </p>
          )}

          {tab === "specifications" && (
            <ul className="list-disc pl-5 space-y-2">
              <li>Durable build</li>
              <li>High filtration efficiency</li>
              <li>Low maintenance</li>
            </ul>
          )}

          {tab === "applications" && (
            <p>
              Suitable for home, commercial, and industrial use.
            </p>
          )}

        </div>
      </div>

      {/* CALLBACK FORM */}
      <div className="bg-white rounded-xl shadow-lg border p-6">

        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Request a Callback
        </h2>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg 
                       text-gray-900 placeholder-gray-500"
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="w-full p-3 border rounded-lg 
                       text-gray-900 placeholder-gray-500"
          />

          <textarea
            rows={4}
            placeholder="Message"
            className="w-full p-3 border rounded-lg 
                       text-gray-900 placeholder-gray-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Submit
          </button>

        </form>
      </div>
    </div>
  );
}