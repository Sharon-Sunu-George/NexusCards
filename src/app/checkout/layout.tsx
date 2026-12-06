import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout — NexusCards",
  description: "Complete your NexusCards prototype order.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
