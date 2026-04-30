"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative py-20 overflow-hidden">

      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-500 opacity-95" />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center text-white">

        {/* TEXT CONTENT */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Smart Water Solutions <br />
            for Every Need
          </h1>

          <p className="mt-4 text-lg text-blue-100">
            High-quality filtration and purification systems designed for homes,
            industries, and commercial use.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-6 flex flex-wrap gap-4">

            <Link
              href="/products"
              className="bg-white text-blue-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Explore Products
            </Link>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              className="bg-green-600 px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition"
            >
              📩 Get Quote
            </a>

          </div>

          {/* TRUST POINTS */}
          <div className="mt-6 flex gap-6 text-sm text-blue-100">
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
            className="rounded-xl shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}