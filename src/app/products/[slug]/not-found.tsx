import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ProductNotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-charcoal">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-lg text-center">
          <span className="nx-eyebrow">Product unavailable</span>
          <h1 className="nx-display text-3xl sm:text-4xl font-medium text-nexus-navy mt-3">
            We couldn&apos;t find that product.
          </h1>
          <p className="text-sm text-nexus-muted mt-4 text-pretty">
            It may have moved or is not part of the current prototype catalogue.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link href="/cards" className="nx-btn nx-btn-primary px-5 py-3">
              Explore Cards
            </Link>
            <Link href="/nfc" className="nx-btn nx-btn-secondary px-5 py-3">
              Explore NFC
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
