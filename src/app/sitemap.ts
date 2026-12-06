import type { MetadataRoute } from "next";
import { ALL_CATALOG_PRODUCTS } from "@/data/products";

const BASE_URL = "https://nexuscards.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/cards`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/nfc`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = ALL_CATALOG_PRODUCTS.filter(
    (p) => p.nfcFormFactor !== "stand" && p.nfcFormFactor !== "band"
  ).map((product) => ({
    url: `${BASE_URL}/products/${product.id}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
