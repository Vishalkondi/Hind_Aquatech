"use client";

import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ p }: any) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group">

      {/* IMAGE */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={p.image || "/images/placeholder.jpg"}
          alt={p.name}
          fill
          className="object-cover group-hover:scale-105 transition duration-300"
        />

        {/* CATEGORY */}
        {p.category && (
          <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
            {p.category}
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col justify-between h-[220px]">

        <div>
          {/* TITLE */}
          <h2 className="font-semibold text-lg text-gray-800">
            {p.name}
          </h2>

          {/* DESCRIPTION (optional) */}
          {p.description && (
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
              {p.description}
            </p>
          )}

          {/* FEATURES (optional) */}
          {p.features && (
            <ul className="text-xs text-gray-500 mt-2 space-y-1">
              {p.features.slice(0, 2).map((f: string, i: number) => (
                <li key={i}>✔ {f}</li>
              ))}
            </ul>
          )}

          {/* PRICE */}
          <p className="text-blue-600 font-semibold mt-2">
            {p.price ? `₹${p.price}` : "Price on Request"}
          </p>
        </div>

        {/* ACTIONS */}
        <div className="mt-4 space-y-2">

          <Link href={`/products/${p.slug}`}>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition">
              View Details
            </button>
          </Link>

          <a
            href={`https://wa.me/919876543210?text=I am interested in ${p.name}`}
            target="_blank"
            className="block text-center bg-green-600 hover:bg-green-700 text-white py-2 rounded transition"
          >
            📩 Get Quote
          </a>

        </div>

      </div>
    </div>
  );
}