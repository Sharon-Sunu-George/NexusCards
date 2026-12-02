import type { Metadata } from "next";
import { Suspense } from "react";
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

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = ALL_CATALOG_PRODUCTS.find((item) => item.id === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetails key={product.id} product={product} />;
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-charcoal">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 mx-auto w-full max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
            <div className="h-[320px] rounded-nx-lg bg-[#EFECE6] animate-pulse" />
          </main>
        }
      >
        <ProductContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
