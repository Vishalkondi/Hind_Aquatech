"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-r from-blue-50 to-blue-100">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* TEXT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Smart Water Solutions <br />
            for Every Need
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            High-quality filtration and purification systems designed for homes,
            industries, and commercial use.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-6 flex flex-wrap gap-4">

            <Link
              href="/products"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition shadow-md"
            >
              Explore Products
            </Link>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition shadow-md"
            >
              📩 Get Quote
            </a>

          </div>

          {/* TRUST POINTS */}
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-gray-600">
            <span>✔ Trusted Quality</span>
            <span>✔ Affordable</span>
            <span>✔ Expert Support</span>
          </div>
        </div>

        {/* IMAGE */}
        <div className="relative">
          <Image
            src="/images/ro.jpg"
            alt="Water Purifier"
            width={500}
            height={350}
            className="rounded-xl shadow-xl hover:scale-105 transition duration-300"
          />
        </div>

      </div>

      {/* OPTIONAL DECORATION (LIGHT EFFECT) */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-0 -left-20 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-30" />

    </section>
  );
}