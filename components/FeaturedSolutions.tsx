"use client";

import Image from "next/image";
import Link from "next/link";

const solutions = [
  {
    title: "Home Water Solutions",
    description:
      "Clean water, happy home. Choose the ideal filter for your family.",
    image: "/images/ro.jpg",
  },
  {
    title: "Commercial Water Solutions",
    description:
      "Enhance purity, elevate performance. Perfect for commercial needs.",
    image: "/images/pump.jpg",
  },
  {
    title: "Water Ionizer",
    description:
      "Fuel your body with antioxidants and minerals.",
    image: "/images/uv.jpg",
  },
  {
    title: "Hydrogen Water",
    description:
      "Experience antioxidant-rich hydrogen water.",
    image: "/images/carbon-filter.jpg",
  },
];

export default function FeaturedSolutions() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {solutions.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-blue-200 rounded-xl 
                         shadow-sm hover:shadow-xl transition 
                         overflow-hidden group"
            >

              {/* IMAGE */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5">

                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 mb-4">
                  {item.description}
                </p>

                {/* BUTTON */}
                <Link href="/products">
                  <button className="w-full border border-blue-600 text-blue-600 
                                     rounded-full py-2 text-sm 
                                     hover:bg-blue-600 hover:text-white 
                                     transition">
                    Explore Your Options →
                  </button>
                </Link>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}