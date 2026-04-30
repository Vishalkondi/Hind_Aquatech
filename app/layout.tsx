import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hind Aquatic Solution | Water Filters & RO Systems",
  description:
    "Buy high-quality water filtration systems like Sand Filter, Carbon Filter, RO System, UV System and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} 
        bg-white text-gray-800`}
      >
        <CartProvider>

          {/* NAVBAR */}
          <Navbar />

          {/* MAIN CONTENT */}
          <main className="min-h-screen pt-20 px-4 md:px-8 lg:px-12 bg-white">
            {children}
          </main>

          {/* FOOTER */}
          <Footer />

          {/* WHATSAPP BUTTON */}
          <WhatsAppButton />

        </CartProvider>
      </body>
    </html>
  );
}