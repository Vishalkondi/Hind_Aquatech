"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-16 text-gray-800">

      {/* TOP */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">

        {/* COMPANY */}
        <div>
          <h2 className="text-xl font-bold text-blue-700">
            Hind Aquatic Solution
          </h2>

          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            Premium water filtration systems for homes, industries, and commercial needs.
          </p>

          {/* SOCIAL */}
          <div className="flex gap-4 mt-4 text-lg">
            <span className="cursor-pointer hover:text-blue-600">📘</span>
            <span className="cursor-pointer hover:text-pink-500">📸</span>
            <span className="cursor-pointer hover:text-blue-400">🐦</span>
            <span className="cursor-pointer hover:text-red-500">▶️</span>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">
            Quick Links
          </h3>

          <ul className="space-y-2 text-sm text-gray-700">
            <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
            <li><Link href="/products" className="hover:text-blue-600">Products</Link></li>
            <li><Link href="/contact" className="hover:text-blue-600">Contact</Link></li>
            <li><Link href="/about" className="hover:text-blue-600">About Us</Link></li>
          </ul>
        </div>

        {/* PRODUCTS */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">
            Products
          </h3>

          <ul className="space-y-2 text-sm text-gray-700">
            <li><Link href="/products?category=RO">RO Systems</Link></li>
            <li><Link href="/products?category=Filters">Water Filters</Link></li>
            <li><Link href="/products?category=Pumps">Pumps</Link></li>
            <li><Link href="/products">All Products</Link></li>
          </ul>
        </div>

        {/* NEWSLETTER + CONTACT */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900">
            Stay Updated
          </h3>

          <p className="text-sm text-gray-600 mb-3">
            Get latest updates & offers
          </p>

          {/* NEWSLETTER */}
          <div className="flex mb-4">
            <input
              type="email"
              placeholder="Enter email"
              className="flex-1 px-3 py-2 border rounded-l-lg text-sm outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-r-lg text-sm">
              Subscribe
            </button>
          </div>

          {/* CONTACT */}
          <p className="text-sm text-gray-700">
            📍 Solapur, Maharashtra
          </p>
          <p className="text-sm text-gray-700 mt-1">
            📞 +91 98765 43210
          </p>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            className="inline-block mt-3 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
          >
            💬 WhatsApp
          </a>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t text-center py-4 text-sm text-gray-500">
        © 2026 Hind Aquatic Solution. All rights reserved.
      </div>

    </footer>
  );
}