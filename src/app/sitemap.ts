import type { MetadataRoute } from "next";

const base = "https://cuckoo.agency";

// ponytail: static page list, add entries by hand when a page is added.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/tools/mvp-cost-calculator`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
