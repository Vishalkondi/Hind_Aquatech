"use client";

import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Testimonials from "@/components/Testimonials";
import TechnologySection from "@/components/TechnologySection";
import ExploreSection from "@/components/ExploreSection";
import FeaturedSolutions from "@/components/FeaturedSolutions";
import SoftenerSection from "@/components/SoftenerSection";
import FAQSection from "@/components/FAQSection";

const categories = [
  { name: "Home Solution", image: "/images/ro.jpg", slug: "home" },
  { name: "Ionizer", image: "/images/uv.jpg", slug: "ionizer" },
  { name: "Filters", image: "/images/sand-filter.jpg", slug: "filters" },
  { name: "Under Sink", image: "/images/carbon-filter.jpg", slug: "under-sink" },
  { name: "Commercial", image: "/images/pump.jpg", slug: "commercial" },
];

const products = [
  {
    id: 1,
    name: "Sand Filter",
    slug: "sand-filter",
    category: "Filters",
    image: "/images/sand-filter.jpg",
  },
  {
    id: 2,
    name: "Carbon Filter",
    slug: "carbon-filter",
    category: "Filters",
    image: "/images/carbon-filter.jpg",
  },
  {
    id: 3,
    name: "RO System",
    slug: "ro-system",
    category: "RO",
    image: "/images/ro.jpg",
  },
  {
    id: 4,
    name: "Water Pump",
    slug: "water-pump",
    category: "Pumps",
    image: "/images/pump.jpg",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Smart Water Solutions for Every Need
            </h1>

            <p className="mt-4 text-gray-700 text-lg">
              High-quality filtration systems for homes & industries.
            </p>

            <div className="mt-6 flex gap-4">
              <Link
                href="/products"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md"
              >
                Explore Products
              </Link>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-md"
              >
                Get Quote
              </a>
            </div>
          </div>

          <Image
            src="/images/ro.jpg"
            alt="Water System"
            width={500}
            height={350}
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* TECHNOLOGY */}
      <TechnologySection />

      {/* EXPLORE OPTIONS */}
      <ExploreSection />

      {/* FEATURED SOLUTIONS */}
      <FeaturedSolutions />

      {/* ⭐ NEW: SOFTENER SECTION */}
      <SoftenerSection />

      {/* CATEGORIES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Our Categories
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map((c, i) => (
              <Link
                key={i}
                href={`/products?category=${c.slug}`}
                className="group bg-white border border-gray-200 rounded-xl 
                           shadow-sm hover:shadow-xl hover:-translate-y-1 
                           transition duration-300 p-5"
              >
                <Image
                  src={c.image}
                  alt={c.name}
                  width={80}
                  height={80}
                  className="mx-auto group-hover:scale-110 transition"
                />

                <p className="mt-4 font-semibold text-gray-800 group-hover:text-blue-600 transition">
                  {c.name}
                </p>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-blue-700">
              Featured Products
            </h2>

            <Link
              href="/products"
              className="text-blue-600 font-medium hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>

        </div>
      </section>

      {/* ⭐ NEW: FAQ SECTION */}
      <FAQSection />

      {/* TESTIMONIALS */}
      <Testimonials />

    </div>
  );
}