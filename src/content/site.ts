import type { Metadata } from "next";

// Facts shared by pages, schema and footer.
export const SITE_URL = "https://cuckoo.agency";
export const EMAIL = "yashsharmaofficially@gmail.com";
export const BRIEF_URL = `mailto:${EMAIL}?subject=${encodeURIComponent("Project brief")}&body=${encodeURIComponent(
  "What I'm building:\nWho it's for:\nWhen I need it live:\n",
)}`;

export const founder = {
  name: "Yash Sharma",
  site: "https://buildwithyash.com",
  x: "https://x.com/buildwithyash",
  linkedin: "https://www.linkedin.com/in/buildwithyash/",
  github: "https://github.com/YASHSHARMAOFFICIALLY",
};

const defaultImage = { url: "/og.png", width: 1200, height: 630, alt: "Cuckoo logo" };

export function pageMetadata(path: string, title: string, description: string, image = defaultImage): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "cuckoo",
      url,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
