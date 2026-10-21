import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Page not found | Cuckoo", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="wrap flex min-h-dvh flex-col items-center justify-center gap-6 text-center">
      <Logo className="h-12" />
      <h1 className="text-4xl font-bold tracking-[-0.03em] text-ink">Page not found</h1>
      <p className="max-w-md text-lg text-muted">That page doesn&apos;t exist or has moved. Head back to the homepage.</p>
      <Link href="/" className="inline-flex h-12 items-center rounded-full bg-accent px-6 font-semibold text-white hover:bg-accent-hover">
        Back to the homepage
      </Link>
    </main>
  );
}
