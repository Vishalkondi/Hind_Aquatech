"use client";

import ProductCard from "./ProductCard";

export default function ProductGrid({ products }: any) {
  if (!products || products.length === 0) {
    return (
      <p className="text-center text-gray-400">
        No products available
      </p>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((p: any) => (
        <ProductCard key={p.id} p={p} />
      ))}
    </div>
  );
}