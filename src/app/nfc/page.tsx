import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NfcCollectionGrid } from "@/components/nfc/NfcCollectionGrid";

export const metadata: Metadata = {
  title: "Explore NFC Technology — NexusCards",
  description:
    "Explore smart tags, desk stands, wearables, and studio kits in the NexusCards NFC collection.",
};

export default function NfcPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4ED] text-[#292929]">
      <Navbar />

      <main className="flex-1">
        <section className="pt-10 pb-8 md:pt-12 md:pb-10 border-b border-[#E5E0D7] bg-[#F7F4ED]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#777777]">
                    COLLECTION / 02
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#182B49] mb-2">
                  Explore NFC
                </h1>
                <p className="text-sm sm:text-base text-[#777777] max-w-xl">
                  Discover smart tags, desk stands, wearables, and studio kits
                  designed for everyday contactless moments.
                </p>
              </div>

              <div className="text-[11px] font-mono text-[#777777] md:text-right">
                Illustrative Prototype Catalogue
              </div>
            </div>
          </div>
        </section>

        <NfcCollectionGrid />

        {/* Cross-collection CTA */}
        <section className="py-14 md:py-20 bg-[#F7F4ED]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#182B49] mb-1.5">
                  Looking for Physical Cards?
                </h2>
                <p className="text-sm text-[#777777]">
                  Browse our full collection of signature, metal, minimal, and custom card concepts.
                </p>
              </div>

              <Link
                href="/cards"
                className="shrink-0 inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#182B49] hover:bg-[#112038] text-white text-xs font-medium tracking-wider uppercase transition-colors group"
              >
                <span>Explore Cards</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
