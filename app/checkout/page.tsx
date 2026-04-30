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
    return /^[6-9]\d{9}$/.test(phone); // Indian format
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

    // 🔥 Clean WhatsApp Message (Professional)
    let message = `*Hind Aquatic Solution - Inquiry*%0A%0A`;

    message += `*Selected Products:*%0A`;

    items.forEach((item) => {
      message += `• ${item.name} (Qty: ${item.qty}) - ₹${
        (item.price || 0) * item.qty
      }%0A`;
    });

    message += `%0A*Total Estimated Cost:* ₹${total}%0A%0A`;

    message += `*Customer Details:*%0A`;
    message += `Name: ${form.name}%0A`;
    message += `Phone: ${form.phone}%0A`;
    message += `Address: ${form.address}%0A%0A`;

    message += `Please share more details and pricing.`;

    window.open(
      `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    clear();
    setLoading(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto p-6">

        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Request a Quote
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          {/* LEFT - FORM */}
          <div className="bg-white border p-6 rounded-xl shadow-sm">

            <h2 className="text-xl font-semibold mb-4">
              Customer Details
            </h2>

            {error && (
              <p className="text-red-500 mb-3">{error}</p>
            )}

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full p-3 border mb-3 rounded focus:ring-2 focus:ring-blue-500"
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              className="w-full p-3 border mb-3 rounded focus:ring-2 focus:ring-blue-500"
              onChange={handleChange}
            />

            <textarea
              name="address"
              placeholder="Address"
              rows={3}
              className="w-full p-3 border mb-3 rounded focus:ring-2 focus:ring-blue-500"
              onChange={handleChange}
            />

            <button
              onClick={handleOrder}
              disabled={loading}
              className={`w-full py-3 rounded-lg transition text-white ${
                loading
                  ? "bg-gray-400"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {loading ? "Sending..." : "📩 Send Inquiry on WhatsApp"}
            </button>

          </div>

          {/* RIGHT - SUMMARY */}
          <div className="bg-white border p-6 rounded-xl shadow-sm">

            <h2 className="text-xl font-semibold mb-4">
              Selected Products
            </h2>

            {items.length === 0 ? (
              <p className="text-gray-500">No products selected</p>
            ) : (
              <>
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between mb-3 text-sm"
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

                <h3 className="text-lg font-bold text-gray-800">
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