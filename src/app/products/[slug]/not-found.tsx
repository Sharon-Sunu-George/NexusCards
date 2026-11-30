import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ProductNotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4ED] text-[#292929]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="max-w-lg text-center">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#777777]">
            Product unavailable
          </span>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#182B49] mt-3">
            We couldn&apos;t find that product.
          </h1>
          <p className="text-sm text-[#777777] mt-4">
            It may have moved or is not part of the current prototype catalogue.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link
              href="/cards"
              className="px-5 py-3 rounded-lg bg-[#182B49] text-white text-xs font-medium uppercase tracking-wider hover:bg-[#0f1d33] transition-colors"
            >
              Explore Cards
            </Link>
            <Link
              href="/nfc"
              className="px-5 py-3 rounded-lg bg-white border border-[#E5E0D7] text-[#182B49] text-xs font-medium uppercase tracking-wider hover:border-[#182B49] transition-colors"
            >
              Explore NFC
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
