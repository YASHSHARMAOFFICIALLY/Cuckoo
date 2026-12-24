import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ClarityInit } from "@/components/ClarityInit";
import "./globals.css";

const title = "cuckoo: Next.js Landing Pages & MVPs for Startup Founders";
const description =
  "cuckoo is Yash Sharma's web studio for startup founders. Next.js landing pages in 2–3 weeks and MVPs in 3–4 weeks. You own all the code and design.";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cuckoo.agency"),
  title,
  description,
  openGraph: {
    type: "website",
    siteName: "cuckoo",
    url: "https://cuckoo.agency/",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cuckoo logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/og.png", alt: "Cuckoo logo" }],
  },
  icons: { icon: [{ url: "/icon-32.png", sizes: "32x32", type: "image/png" }] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body className="font-sans">
        <ClarityInit />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
