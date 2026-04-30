import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetail({ params }: Props) {
  // ✅ Next.js 15 fix
  const { slug } = await params;

  // ✅ Fetch products
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });

  const json = await res.json();

  // ✅ Handle both formats
  const products = json.data || json || [];

  // ✅ Find product safely
  const product = products.find(
    (p: any) =>
      p.slug?.toLowerCase() === slug.toLowerCase()
  );

  // ✅ Stop if not found
  if (!product) {
    return notFound();
  }

  return <ProductDetailClient product={product} />;
}