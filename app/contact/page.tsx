"use client";

import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    // ✅ Basic validation
    if (!form.name || !form.phone || !form.message) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      // 🔥 Send to API
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess("Message sent successfully!");
        setForm({ name: "", phone: "", message: "" });
      } else {
        alert("Something went wrong");
      }
    } catch (err) {
      console.log(err);
      alert("Error sending message");
    }

    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-black min-h-screen py-16 px-6">

      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-center text-blue-500 mb-10">
          Contact Us
        </h1>

        {/* CONTACT INFO */}
        <div className="bg-white/10 backdrop-blur-md border border-gray-700 rounded-2xl p-6 mb-10 shadow-lg">

          <div className="space-y-4 text-gray-200">

            <div className="flex items-center gap-3">
              <Phone className="text-green-400" />
              <span>+91 9876543210</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="text-blue-400" />
              <span>info@hindaquatic.com</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-red-400" />
              <span>Solapur, Maharashtra, India</span>
            </div>

          </div>
        </div>

        {/* FORM */}
        <div className="bg-white/10 backdrop-blur-md border border-gray-700 rounded-2xl p-8 shadow-lg">

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-black/50 text-white border border-gray-600 focus:border-blue-500 outline-none"
            />

            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full p-3 rounded-lg bg-black/50 text-white border border-gray-600 focus:border-blue-500 outline-none"
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              className="w-full p-3 rounded-lg bg-black/50 text-white border border-gray-600 focus:border-blue-500 outline-none"
            ></textarea>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white py-3 rounded-lg font-semibold transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {/* ✅ SUCCESS MESSAGE */}
            {success && (
              <p className="text-green-400 text-center">{success}</p>
            )}

          </form>

          {/* 🔥 WHATSAPP QUICK BUTTON */}
          <a
            href={`https://wa.me/919876543210?text=Hi, I want to contact you`}
            target="_blank"
            className="block text-center mt-4 text-green-400"
          >
            Or chat on WhatsApp →
          </a>

        </div>

      </div>
    </div>
  );
}