"use client";

import Image from "next/image";

const technologies = [
  { name: "RO", image: "/images/ro.jpg" },
  { name: "UV", image: "/images/uv.jpg" },
  { name: "HRR", image: "/images/sand-filter.jpg" },
  { name: "ESS", image: "/images/carbon-filter.jpg" },
  { name: "RESIN", image: "/images/iron.jpg" },
  { name: "IONIZER", image: "/images/uv.jpg" },
];

export default function TechnologySection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-gray-900 mb-12">
          Our Technologies
        </h2>

        <div className="flex flex-wrap justify-center gap-10">

          {technologies.map((tech, i) => (
            <div key={i} className="group text-center">

              {/* CIRCLE */}
              <div className="w-28 h-28 flex items-center justify-center 
                              rounded-full border-2 border-blue-600 
                              bg-white shadow-md 
                              group-hover:shadow-xl group-hover:scale-110 
                              transition duration-300">

                <Image
                  src={tech.image}
                  alt={tech.name}
                  width={60}
                  height={60}
                  className="object-contain"
                />
              </div>

              {/* TEXT */}
              <p className="mt-4 font-semibold text-gray-800 group-hover:text-blue-600 transition">
                {tech.name}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}