"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validatePhone = (phone: string) => {
    return /^[6-9]\d{9}$/.test(phone);
  };

  const handleOrder = () => {
    if (!form.name || !form.phone || !form.address) {
      setError("Please fill all details");
      return;
    }

    if (!validatePhone(form.phone)) {
      setError("Enter valid 10-digit phone number");
      return;
    }

    if (items.length === 0) {
      setError("No products selected");
      return;
    }

    setError("");
    setLoading(true);

    // ✅ WhatsApp Message
    let message = `*Hind Aquatic Solution - Inquiry*\n\n`;

    message += `*Selected Products:*\n`;
    items.forEach((item) => {
      message += `• ${item.name} (Qty: ${item.qty}) - ₹${
        (item.price || 0) * item.qty
      }\n`;
    });

    message += `\n*Total Estimated Cost:* ₹${total}\n\n`;

    message += `*Customer Details:*\n`;
    message += `Name: ${form.name}\n`;
    message += `Phone: ${form.phone}\n`;
    message += `Address: ${form.address}\n\n`;

    message += `Please share more details and pricing.`;

    window.open(
      `https://wa.me/919876543210?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    clear();
    setLoading(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto p-6">

        {/* TITLE */}
        <h1 className="text-3xl font-bold mb-6 text-gray-900">
          Request a Quote
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          {/* LEFT - FORM */}
          <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">

            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Customer Details
            </h2>

            {error && (
              <p className="text-red-500 mb-3 text-sm">{error}</p>
            )}

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full p-3 border border-gray-300 mb-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              className="w-full p-3 border border-gray-300 mb-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={handleChange}
            />

            <textarea
              name="address"
              placeholder="Address"
              rows={3}
              className="w-full p-3 border border-gray-300 mb-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={handleChange}
            />

            <button
              onClick={handleOrder}
              disabled={loading}
              className={`w-full py-3 rounded-lg text-white transition ${
                loading
                  ? "bg-gray-400"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {loading ? "Sending..." : "📩 Send Inquiry on WhatsApp"}
            </button>

          </div>

          {/* RIGHT - SUMMARY */}
          <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">

            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Selected Products
            </h2>

            {items.length === 0 ? (
              <p className="text-gray-500">No products selected</p>
            ) : (
              <>
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between mb-3 text-sm text-gray-700"
                  >
                    <span>
                      {item.name} × {item.qty}
                    </span>
                    <span className="font-medium">
                      ₹{(item.price || 0) * item.qty}
                    </span>
                  </div>
                ))}

                <hr className="my-4" />

                <h3 className="text-lg font-bold text-blue-600">
                  Total: ₹{total}
                </h3>
              </>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}