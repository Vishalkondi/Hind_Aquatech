"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="flex items-center gap-2 
                      bg-green-600 text-white 
                      px-4 py-3 rounded-full 
                      shadow-lg hover:shadow-xl 
                      hover:bg-green-700 
                      transition-all duration-300">

        {/* ICON */}
        <MessageCircle size={20} />

        {/* TEXT */}
        <span className="hidden md:inline text-sm font-medium">
          Chat with us
        </span>
      </div>

      {/* PING ANIMATION */}
      <span className="absolute inset-0 rounded-full bg-green-400 opacity-30 animate-ping"></span>
    </a>
  );
}