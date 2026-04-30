"use client";

import { useState } from "react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Paramjeet Singh",
      location: "Indore",
      text: "My experience has been really good. The service team was professional and quick. Highly recommended for water purification solutions.",
    },
    {
      name: "Rahul Sharma",
      location: "Pune",
      text: "Excellent product quality and support. Installation was smooth and hassle-free.",
    },
  ];

  const [index, setIndex] = useState(0);

  return (
    <section className="bg-gray-50 py-16">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-center text-blue-800 mb-10">
        Testimonials
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-6">

        {/* LEFT - TEXT TESTIMONIAL */}
        <div className="bg-white rounded-xl shadow-md p-6 relative">

          <span className="text-5xl text-gray-300 absolute top-4 left-4">“</span>

          <p className="text-gray-700 leading-relaxed mt-6">
            {testimonials[index].text}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-300 rounded-full" />
            <div>
              <p className="font-semibold text-gray-900">
                {testimonials[index].name}
              </p>
              <p className="text-sm text-gray-500">
                {testimonials[index].location}
              </p>
            </div>
          </div>

          {/* NAV BUTTONS */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() =>
                setIndex((prev) =>
                  prev === 0 ? testimonials.length - 1 : prev - 1
                )
              }
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              ‹
            </button>

            <button
              onClick={() =>
                setIndex((prev) =>
                  prev === testimonials.length - 1 ? 0 : prev + 1
                )
              }
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              ›
            </button>
          </div>
        </div>

        {/* RIGHT - YOUTUBE VIDEO */}
        <div className="bg-white rounded-xl shadow-md p-4">

          <div className="relative w-full h-64 md:h-72 rounded-lg overflow-hidden">

            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/C_XbtaCqlbg"
              title="Client Testimonial"
              frameBorder="0"
              allowFullScreen
            ></iframe>

          </div>

        </div>

      </div>
    </section>
  );
}