import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductDetails } from "@/components/ProductDetails";
import { ALL_CATALOG_PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Product Details — NexusCards",
  description: "Explore a NexusCards product concept.",
};

export function generateStaticParams() {
  return ALL_CATALOG_PRODUCTS.map((product) => ({ slug: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = ALL_CATALOG_PRODUCTS.find((item) => item.id === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-charcoal">
      <Navbar />
      <ProductDetails key={product.id} product={product} />
      <Footer />
    </div>
  );
}
