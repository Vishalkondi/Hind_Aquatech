"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function Navbar() {
  const { count = 0 } = useCart() || {};
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/logo.jpg" alt="logo" width={45} height={45} />
          <h1 className="text-xl font-bold text-blue-700">Hind Aquatech</h1>
        </Link>

        {/* MENU */}
        <div className="flex gap-8 font-medium text-gray-800">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/contact">Support</Link>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-5">
          <span className="text-xl">👤</span>

          <div className="relative">
            <Link href="/cart">🛒</Link>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {count}
              </span>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-white border-t px-6 py-4 space-y-4">
          <Link href="/" className="block">Home</Link>
          <Link href="/products" className="block">Products</Link>
          <Link href="/contact" className="block">Support</Link>
        </div>
      )}
    </nav>
  );
}