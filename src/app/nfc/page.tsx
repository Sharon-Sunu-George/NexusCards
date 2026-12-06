import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NfcCollectionGrid } from "@/components/nfc/NfcCollectionGrid";

export const metadata: Metadata = {
  title: "NFC Smart Tags, Discs & Studio Kits | NexusCards",
  description:
    "Shop minimalist NFC tags, adhesive smart discs, and studio kits by NexusCards. Share digital business cards and links in one tap with no app required.",
  alternates: {
    canonical: "https://nexuscards.vercel.app/nfc",
  },
  openGraph: {
    title: "NFC Smart Tags, Discs & Studio Kits | NexusCards",
    description:
      "Shop minimalist NFC tags, adhesive smart discs, and studio kits by NexusCards. Share digital business cards and links in one tap with no app required.",
    url: "https://nexuscards.vercel.app/nfc",
  },
  twitter: {
    card: "summary_large_image",
    title: "NFC Smart Tags, Discs & Studio Kits | NexusCards",
    description:
      "Shop minimalist NFC tags, adhesive smart discs, and studio kits by NexusCards. Share digital business cards and links in one tap with no app required.",
  },
};

export default function NfcPage() {
  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-charcoal">
      <Navbar />

      <main className="flex-1">
        <section className="border-b border-[#1E1D1B]/10 bg-[#E8E4DC] py-10">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="mb-2.5 inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8502D]" />
                  <span className="nx-eyebrow text-[#1E1D1B]/55">Collection / 02</span>
                </div>
                <h1 className="nx-display mb-2 text-3xl font-medium text-[#1E1D1B] sm:text-4xl">
                  Explore NFC
                </h1>
                <p className="max-w-lg text-sm leading-relaxed text-[#1E1D1B]/70 text-pretty sm:text-base">
                  Discover smart tags and studio kits designed for everyday
                  contactless moments.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="grid grid-cols-1 divide-y divide-[#1E1D1B]/12 border-t border-[#1E1D1B]/12 pt-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:border-t-0 sm:pt-0">
                  <div className="py-2.5 sm:py-0 sm:pr-5">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#1E1D1B]/50">
                      Formats
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#1E1D1B]">
                      Adhesive Discs, Tags &amp; Kits
                    </div>
                  </div>
                  <div className="py-2.5 sm:px-5 sm:py-0">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#1E1D1B]/50">
                      Chip
                    </div>
                    <div className="mt-1 font-mono text-xs font-medium text-[#1E1D1B]">
                      NTAG216 · Anti-Metal Shielding
                    </div>
                  </div>
                  <div className="py-2.5 sm:py-0 sm:pl-5">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#1E1D1B]/50">
                      Compatibility
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#1E1D1B]">
                      iOS &amp; Android
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <NfcCollectionGrid />

        {/* Cross-collection CTA */}
        <section className="py-14 md:py-20 bg-[#EFECE6]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="nx-display text-2xl sm:text-3xl font-medium text-nexus-navy mb-1.5">
                  Looking for Physical Cards?
                </h2>
                <p className="text-sm text-nexus-muted text-pretty">
                  Browse our full collection of signature, metal, minimal, and custom card concepts.
                </p>
              </div>

              <Link
                href="/cards"
                className="nx-btn nx-btn-primary shrink-0 px-6 py-3.5 group"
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
