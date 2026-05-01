"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Star, ShoppingCart, Eye } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ p }: any) {
  const { add } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card className="bg-white border border-gray-200 shadow-sm hover:shadow-lg transition rounded-xl">

        {/* IMAGE */}
        <div className="relative h-52 overflow-hidden rounded-t-xl">
          <Image
            src={p.image || "/images/placeholder.jpg"}
            alt={p.name}
            fill
            className="object-cover hover:scale-105 transition"
          />

          {/* CATEGORY */}
          {p.category && (
            <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
              {p.category}
            </span>
          )}

          {/* BADGE */}
          {p.tag && (
            <div className="absolute top-2 right-2">
              <Badge className="bg-gray-100 text-gray-800 border">
                {p.tag}
              </Badge>
            </div>
          )}
        </div>

        {/* CONTENT */}
        <CardContent className="p-4 space-y-2 bg-white">

          <h2 className="font-semibold text-lg text-gray-900">
            {p.name}
          </h2>

          {/* RATING */}
          <div className="flex gap-1 text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
          </div>

          {/* DESCRIPTION */}
          {p.description && (
            <p className="text-sm text-gray-600 line-clamp-2">
              {p.description}
            </p>
          )}

          {/* PRICE */}
          <p className="text-blue-600 font-semibold">
            {p.price ? `₹${p.price}` : "Price on Request"}
          </p>

        </CardContent>

        {/* ACTIONS */}
        <CardFooter className="flex flex-col gap-2 p-4 pt-0 bg-white">

          <Link href={`/products/${p.slug}`} className="w-full">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              View Details
            </Button>
          </Link>

          <Button
            variant="outline"
            className="w-full flex gap-2 border-gray-300 text-gray-700 hover:bg-gray-100"
            onClick={() => add(p)}
          >
            <ShoppingCart size={16} /> Add to Cart
          </Button>

          <Button
            variant="outline"
            className="w-full flex gap-2 border-gray-300 text-gray-700 hover:bg-gray-100"
            onClick={() => setOpen(true)}
          >
            <Eye size={16} /> Quick View
          </Button>

          <a
            href={`https://wa.me/919876543210?text=I am interested in ${p.name}`}
            target="_blank"
            className="w-full"
          >
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
              📩 Get Quote
            </Button>
          </a>

        </CardFooter>
      </Card>

      {/* QUICK VIEW MODAL */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-white">

          <DialogHeader>
            <DialogTitle className="text-gray-900">
              {p.name}
            </DialogTitle>
          </DialogHeader>

          <Image
            src={p.image}
            alt={p.name}
            width={400}
            height={250}
            className="rounded-lg"
          />

          <p className="text-gray-600 text-sm">
            {p.description || "No description available"}
          </p>

          <p className="font-semibold text-blue-600">
            {p.price ? `₹${p.price}` : "Price on Request"}
          </p>

          <Button
            onClick={() => add(p)}
            className="w-full bg-blue-600 text-white"
          >
            Add to Cart
          </Button>

        </DialogContent>
      </Dialog>
    </>
  );
}