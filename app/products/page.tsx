"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

type Product = {
  id: number;
  name: string;
  slug: string;
  category?: string;
  image: string;
  price?: number;
  shortDescription?: string;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data || []);
        setLoading(false);
      })
      .catch(() => {
        setProducts([]);
        setLoading(false);
      });
  }, []);

  // 🔥 Categories
  const categories = [
    "All",
    ...Array.from(
      new Set(
        products
          .map((p) => p.category)
          .filter((c): c is string => Boolean(c))
      )
    ),
  ];

  // 🔥 Filter
  const filtered = products.filter((p) => {
    const matchCategory =
      selected === "All" ||
      p.category?.toLowerCase() === selected.toLowerCase();

    const matchSearch = p.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold text-blue-700">
            Our Products
          </h1>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-80 p-3 border rounded-lg"
          />
        </div>

        <div className="flex gap-6">

          {/* SIDEBAR */}
<div className="hidden md:block w-1/4 bg-white p-6 rounded-xl border shadow-sm">

  <h2 className="font-semibold mb-4 text-gray-900 text-lg">
    Categories
  </h2>

  {/* IMAGE */}
  <div className="mb-5">
    <Image
      src="/images/ro.jpg"
      alt="Water Solution"
      width={300}
      height={160}
      className="rounded-lg w-full h-40 object-cover"
    />
    <p className="text-sm text-gray-500 mt-2 text-center">
      Explore water solutions
    </p>
  </div>

  {/* CATEGORY LIST */}
  {categories.map((cat) => (
    <div
      key={cat}
      onClick={() => setSelected(cat)}
      className={`p-3 mb-2 rounded-lg cursor-pointer transition font-medium ${
        selected === cat
          ? "bg-blue-600 text-white shadow"
          : "text-gray-800 hover:bg-gray-100 hover:pl-4"
      }`}
    >
      {cat}
    </div>
  ))}

</div>

          
          
          {/* PRODUCTS */}
          <div className="w-full">

            {loading && (
              <p className="text-center text-gray-500">
                Loading...
              </p>
            )}

            {!loading && filtered.length === 0 && (
              <p className="text-center text-gray-400">
                No products found
              </p>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {!loading &&
                filtered.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition"
                  >

                    {/* IMAGE */}
                    <div className="relative h-52">
                      <Image
                        src={p.image || "/images/placeholder.jpg"}
                        alt={p.name}
                        fill
                        className="object-cover"
                      />

                      <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                        {p.category || "General"}
                      </span>
                    </div>

                    {/* CONTENT */}
                    <div className="p-4">
                      <h2 className="font-semibold text-gray-800">
                        {p.name}
                      </h2>

                      {/* 🔥 SHORT DESCRIPTION */}
                      <p className="text-sm text-gray-500 mt-1">
                        {p.shortDescription || "High quality product"}
                      </p>

                      {/* 🔥 PRICE */}
                      <p className="text-blue-600 font-bold mt-2">
                        {p.price
                          ? `₹${p.price.toLocaleString()}`
                          : "Price on Request"}
                      </p>

                      {/* ACTIONS */}
                      <div className="mt-4 space-y-2">

                        <Link href={`/products/${p.slug}`}>
                          <button className="w-full bg-blue-600 text-white py-2 rounded">
                            View Details
                          </button>
                        </Link>

                        <button
                          onClick={() => addToCart(p)}
                          className="w-full bg-orange-500 text-white py-2 rounded"
                        >
                          🛒 Add to Cart
                        </button>

                        <a
                          href={`https://wa.me/919876543210?text=I want ${p.name}`}
                          target="_blank"
                          className="block text-center bg-green-500 text-white py-2 rounded"
                        >
                          Get Quote
                        </a>

                      </div>
                    </div>

                  </div>
                ))}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}