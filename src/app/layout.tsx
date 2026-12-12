import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexuscards.vercel.app"),
  title: {
    default: "NexusCards — Precision Custom Business Cards",
    template: "%s",
  },
  description:
    "Discover precision-crafted custom business cards by NexusCards. Brushed metal and matte polymer finishes tailored for lasting impressions.",
  keywords: [
    "custom business cards",
    "metal business cards",
    "matte polymer business cards",
    "personalized business cards",
    "NexusCards",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "NexusCards",
    title: "NexusCards — Precision Custom Business Cards",
    description:
      "Discover precision-crafted custom business cards by NexusCards. Brushed metal and matte polymer finishes tailored for lasting impressions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NexusCards — Precision Custom Business Cards",
    description:
      "Discover precision-crafted custom business cards by NexusCards. Brushed metal and matte polymer finishes tailored for lasting impressions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "scroll-smooth",
        inter.variable,
        cormorant.variable,
        "font-sans"
      )}
    >
      <body className="min-h-screen bg-nexus-bg text-nexus-charcoal antialiased selection:bg-nexus-navy selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
