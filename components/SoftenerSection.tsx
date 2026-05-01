"use client";

import Image from "next/image";

const softeners = [
  {
    name: "Bathroom Softener",
    image: "/images/sand-filter.jpg",
  },
  {
    name: "Apartment Softener",
    image: "/images/ro.jpg",
  },
  {
    name: "Large Capacity Softener",
    image: "/images/pump.jpg",
  },
];

export default function SoftenerSection() {
  return (
    <section className="py-16 bg-gray-50 text-center">
      <div className="max-w-6xl mx-auto px-6">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-blue-900 mb-12">
          Range of Water Softeners for Healthier Skin and Hair
        </h2>

        {/* ITEMS */}
        <div className="flex flex-wrap justify-center gap-10">

          {softeners.map((item, i) => (
            <div key={i} className="text-center group">

              {/* CIRCLE IMAGE */}
              <div className="w-40 h-40 mx-auto flex items-center justify-center 
                              rounded-full border-2 border-blue-600 
                              bg-white shadow-md 
                              group-hover:scale-105 group-hover:shadow-xl transition">

                <Image
                  src={item.image}
                  alt={item.name}
                  width={90}
                  height={90}
                  className="object-contain"
                />
              </div>

              {/* TEXT */}
              <p className="mt-4 font-semibold text-gray-800 group-hover:text-blue-600">
                {item.name}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}