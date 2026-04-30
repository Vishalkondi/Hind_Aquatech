"use client";

import Image from "next/image";
import Link from "next/link";

export function CategorySection() {
  const categories = [
    { name: "RO Systems", image: "/images/ro.jpg", slug: "ro" },
    { name: "Filters", image: "/images/sand-filter.jpg", slug: "filters" },
    { name: "Pumps", image: "/images/pump.jpg", slug: "pumps" },
    { name: "Accessories", image: "/images/carbon-filter.jpg", slug: "accessories" },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Our Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {categories.map((c, i) => (
            <Link
              key={i}
              href={`/products?category=${c.slug}`}
              className="group bg-white border border-gray-200 rounded-xl 
                         shadow-md hover:shadow-xl hover:-translate-y-1 
                         transition duration-300"
            >

              {/* IMAGE */}
              <div className="relative h-40">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-300"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition"></div>
              </div>

              {/* TEXT */}
              <div className="p-4 text-center">
                <p className="font-semibold text-gray-800 group-hover:text-blue-600 transition">
                  {c.name}
                </p>
              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}