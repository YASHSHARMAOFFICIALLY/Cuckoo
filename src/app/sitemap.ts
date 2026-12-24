import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

// ponytail: static page list. Add a page by hand, and bump its date when its content changes.
const pages = [
  { path: "/", lastModified: "2026-12-25" },
  { path: "/services/mvp-development", lastModified: "2026-12-25" },
  { path: "/services/landing-pages", lastModified: "2026-12-25" },
  { path: "/services/monthly-retainer", lastModified: "2026-12-25" },
  { path: "/work", lastModified: "2026-12-25" },
  { path: "/work/elevate-with-ana", lastModified: "2026-12-25" },
  { path: "/work/civictrack", lastModified: "2026-12-25" },
  { path: "/pricing", lastModified: "2026-12-25" },
  { path: "/about", lastModified: "2026-12-25" },
  { path: "/tools/mvp-cost-calculator", lastModified: "2026-12-25" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({ url: `${SITE_URL}${path}`, lastModified }));
}
