"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Why do I need a water purifier?",
    a: "It removes harmful impurities and ensures safe drinking water.",
  },
  {
    q: "What are the benefits of water purifiers?",
    a: "They improve taste, remove contaminants, and protect health.",
  },
  {
    q: "Can I install a purifier myself?",
    a: "Basic models yes, but professional installation is recommended.",
  },
  {
    q: "Is it suitable for all water sources?",
    a: "Yes, depending on filtration type (RO/UV/UF).",
  },
  {
    q: "Do you offer customer support?",
    a: "Yes, we provide full installation and maintenance support.",
  },
  {
    q: "How is it different from others?",
    a: "Advanced filtration with better durability and efficiency.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">
          Frequently Asked Questions
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {faqs.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-sm border p-4"
            >
              {/* QUESTION */}
              <div
                onClick={() => setOpen(open === i ? null : i)}
                className="flex justify-between items-center cursor-pointer"
              >
                <p className="font-medium text-gray-800">{item.q}</p>
                <span className="text-xl text-blue-600">+</span>
              </div>

              {/* ANSWER */}
              {open === i && (
                <p className="mt-3 text-sm text-gray-600">
                  {item.a}
                </p>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}