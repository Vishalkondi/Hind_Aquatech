"use client";

import Link from "next/link";

export default function ExploreSection() {
  return (
    <section className="bg-gray-100 py-10 border-t border-b">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* TITLE */}
        <h2 className="text-xl md:text-2xl font-semibold text-blue-700 mb-8">
          Explore Your Options
        </h2>

        {/* OPTIONS */}
        <div className="grid grid-cols-3 gap-6">

          {/* SERVICE */}
          <Link href="/contact" className="group flex flex-col items-center gap-2">
            <div className="text-3xl group-hover:scale-110 transition">
              👨‍🔧
            </div>
            <p className="text-gray-800 font-medium group-hover:text-blue-600 transition">
              Schedule Service
            </p>
          </Link>

          {/* PRODUCTS */}
          <Link href="/products" className="group flex flex-col items-center gap-2">
            <div className="text-3xl group-hover:scale-110 transition">
              📄
            </div>
            <p className="text-gray-800 font-medium group-hover:text-blue-600 transition">
              Explore Products
            </p>
          </Link>

          {/* DEMO */}
          <Link href="/contact" className="group flex flex-col items-center gap-2">
            <div className="text-3xl group-hover:scale-110 transition">
              📅
            </div>
            <p className="text-gray-800 font-medium group-hover:text-blue-600 transition">
              Book a Demo
            </p>
          </Link>

        </div>

      </div>
    </section>
  );
}