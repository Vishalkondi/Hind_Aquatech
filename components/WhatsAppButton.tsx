"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* BUTTON */}
      <div className="flex items-center gap-2 bg-green-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-700 transition">

        {/* ICON */}
        <span className="text-lg">💬</span>

        {/* TEXT (HIDDEN ON MOBILE) */}
        <span className="hidden md:inline text-sm font-medium">
          Chat with us
        </span>
      </div>
    </a>
  );
}