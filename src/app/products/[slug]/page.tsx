import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductDetails } from "@/components/ProductDetails";
import { ALL_CATALOG_PRODUCTS } from "@/data/products";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = ALL_CATALOG_PRODUCTS.find((item) => item.id === slug);

  if (!product) {
    return {
      title: "Product Unavailable — NexusCards",
      robots: { index: false, follow: false },
    };
  }

  const title = `${product.name} — ${product.category} | NexusCards`;
  const rawDesc = `${product.name} crafted in ${product.material}. ${product.tagline} Share your digital business card in one tap with NexusCards.`;
  const description =
    rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trimEnd()}...` : rawDesc;
  const canonicalUrl = `https://nexuscards.vercel.app/products/${product.id}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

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
