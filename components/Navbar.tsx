"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useEffect, useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";

const allProducts = [
  { name: "RO System", slug: "ro-system" },
  { name: "Sand Filter", slug: "sand-filter" },
  { name: "Carbon Filter", slug: "carbon-filter" },
  { name: "Water Pump", slug: "water-pump" },
];

export default function Navbar() {
  const { count, items } = useCart();
  const router = useRouter();

  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  // Theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 🔥 Close search on outside click
  useEffect(() => {
    const handleClick = (e: any) => {
      if (!searchRef.current?.contains(e.target)) {
        setShowSearch(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setDark(!dark);
  };

  // Search suggestions
  const suggestions = useMemo(() => {
    if (!query) return [];
    return allProducts.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/products?search=${query}`);
    setQuery("");
    setShowSearch(false);
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition
      bg-white dark:bg-gray-900 border-b
      ${scrolled ? "shadow-md" : "shadow-sm"}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/logo.jpg" alt="logo" width={45} height={45} />
          <div>
            <h1 className="text-lg font-bold text-blue-700 dark:text-blue-400">
              Hind Aquatech
            </h1>
            <p className="text-xs text-gray-400 hidden md:block">
              #PureWater
            </p>
          </div>
        </Link>

        {/* MENU */}
        <div className="hidden md:flex gap-6 font-medium text-gray-700 dark:text-gray-200 items-center">

          <Link href="/" className="hover:text-blue-600">Home</Link>

          {/* MEGA MENU */}
          <div className="relative group">
            <span className="cursor-pointer hover:text-blue-600">
              Products ▾
            </span>

            <div className="absolute left-0 hidden group-hover:block bg-white dark:bg-gray-800 shadow-xl p-6 mt-3 w-[520px] rounded-xl">

              <div className="grid grid-cols-2 gap-6 text-sm">

                <div>
                  <h3 className="font-semibold mb-3 text-blue-600">
                    Home Solutions
                  </h3>
                  <Link href="/products?category=RO" className="block py-1 hover:text-blue-600">💧 RO Systems</Link>
                  <Link href="/products?category=Filters" className="block py-1 hover:text-blue-600">🧪 Filters</Link>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 text-blue-600">
                    Commercial
                  </h3>
                  <Link href="/products?category=Pumps" className="block py-1 hover:text-blue-600">⚙️ Pumps</Link>
                  <Link href="/products" className="block py-1 hover:text-blue-600">📦 All Products</Link>
                </div>

              </div>

            </div>
          </div>

          <Link href="/contact" className="hover:text-blue-600">
            Service Support
          </Link>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* SEARCH */}
          <div ref={searchRef} className="relative hidden md:block">
            <form onSubmit={handleSearch}>
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSearch(true);
                }}
                placeholder="Search products..."
                className="px-4 py-1 border rounded-full w-48 focus:ring-2 focus:ring-blue-500"
              />
            </form>

            {showSearch && suggestions.length > 0 && (
              <div className="absolute top-10 w-full bg-white shadow rounded p-2 z-50">
                {suggestions.map((s) => (
                  <div
                    key={s.slug}
                    onClick={() => {
                      router.push(`/products/${s.slug}`);
                      setShowSearch(false);
                      setQuery("");
                    }}
                    className="p-2 hover:bg-gray-100 cursor-pointer text-sm rounded"
                  >
                    {s.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* THEME */}
          <button onClick={toggleTheme}>
            {dark ? "🌙" : "☀️"}
          </button>

          {/* USER */}
          <span className="cursor-pointer">👤</span>

          {/* CART */}
          <div className="relative group">
            <Link href="/cart">🛒</Link>

            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {count}
              </span>
            )}

            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 shadow-lg p-3 rounded hidden group-hover:block">
              {items?.length === 0 ? (
                <p className="text-sm text-gray-500">Cart empty</p>
              ) : (
                items.slice(0, 3).map((item: any) => (
                  <div key={item.id} className="text-sm mb-2">
                    {item.name} x {item.qty}
                  </div>
                ))
              )}
              <Link href="/cart" className="block mt-2 text-blue-600 text-sm">
                View Cart →
              </Link>
            </div>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-4 space-y-3 bg-white dark:bg-gray-900">
          <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/products" onClick={() => setMobileOpen(false)}>Products</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
}