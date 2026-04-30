import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      id: 1,
      name: "Sand Filter",
      slug: "sand-filter",
      category: "Filters",
      image: "/images/sand-filter.jpg",

      // ✅ NEW: multiple images (gallery)
      images: [
        "/images/sand-filter.jpg",
        "/images/sand-filter-2.jpg",
      ],

      description:
        "High-quality sand filtration system designed to remove suspended particles and impurities from water.",
      price: 12000,

      // ✅ NEW: short description
      shortDescription: "Efficient filtration for clean and clear water",

      // ✅ NEW: stock & rating
      inStock: true,
      rating: 4.5,
      reviews: 120,

      // ✅ FEATURES
      features: [
        "Removes dirt & suspended particles",
        "Durable FRP body",
        "Low maintenance",
      ],

      // ✅ SPECIFICATIONS
      specifications: {
        capacity: "1000 LPH",
        material: "FRP",
        warranty: "1 Year",
        pressure: "2-4 bar",
      },

      // ✅ APPLICATIONS
      applications: [
        "Residential use",
        "Swimming pools",
        "Industrial water treatment",
      ],

      // ✅ NEW: tags
      tags: ["filter", "water", "industrial"],

      // ✅ NEW: related products
      related: ["carbon-filter", "ro-system"],
    },

    {
      id: 2,
      name: "RO System",
      slug: "ro-system",
      category: "RO",
      image: "/images/ro.jpg",
      images: ["/images/ro.jpg"],

      description:
        "Advanced reverse osmosis system that removes dissolved impurities and provides safe drinking water.",
      price: 25000,

      shortDescription: "Pure drinking water for your home",
      inStock: true,
      rating: 4.7,
      reviews: 200,

      features: [
        "Removes TDS & heavy metals",
        "Multi-stage purification",
        "Energy efficient",
      ],

      specifications: {
        capacity: "15 L/hr",
        stages: "7 Stage Filtration",
        warranty: "1 Year",
      },

      applications: [
        "Home drinking water",
        "Offices",
        "Commercial spaces",
      ],

      tags: ["ro", "drinking", "home"],
      related: ["sand-filter"],
    },

    {
      id: 3,
      name: "Carbon Filter",
      slug: "carbon-filter",
      category: "Filters",
      image: "/images/carbon-filter.jpg",
      images: ["/images/carbon-filter.jpg"],

      description:
        "Activated carbon filter removes chlorine, odor, and organic impurities from water.",
      price: 9000,

      shortDescription: "Improves water taste and removes odor",
      inStock: true,
      rating: 4.3,
      reviews: 80,

      features: [
        "Removes chlorine & odor",
        "Improves taste",
        "Eco-friendly filtration",
      ],

      specifications: {
        capacity: "800 LPH",
        material: "Activated Carbon",
        warranty: "1 Year",
      },

      applications: [
        "Home use",
        "Pre-filtration systems",
      ],

      tags: ["carbon", "filter"],
      related: ["sand-filter"],
    },

    {
      id: 4,
      name: "Water Pump",
      slug: "water-pump",
      category: "Pumps",
      image: "/images/pump.jpg",
      images: ["/images/pump.jpg"],

      description:
        "High-performance water pump suitable for residential and industrial applications.",
      price: 15000,

      shortDescription: "Powerful and energy-efficient pump",
      inStock: true,
      rating: 4.6,
      reviews: 95,

      features: [
        "High pressure output",
        "Energy efficient motor",
        "Long-lasting performance",
      ],

      specifications: {
        power: "1 HP",
        voltage: "220V",
        warranty: "1 Year",
      },

      applications: [
        "Water supply systems",
        "Agriculture",
        "Industrial usage",
      ],

      tags: ["pump", "motor"],
      related: ["sand-filter"],
    },
  ]);
}