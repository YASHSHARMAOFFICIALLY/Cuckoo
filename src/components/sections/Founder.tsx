import Link from "next/link";
import { founder } from "@/content/site";

const links = [
  { label: "LinkedIn", href: founder.linkedin },
  { label: "X", href: founder.x },
  { label: "GitHub", href: founder.github },
  { label: "buildwithyash.com", href: founder.site },
];

export default function Founder() {
  return (
    <section className="border-t border-line">
      <div className="wrap grid gap-6 py-14 sm:py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">Built by {founder.name}</h2>
        <div>
          <p className="max-w-2xl text-lg text-pretty text-muted">
            cuckoo is a small studio run by {founder.name}, a software engineer who works remotely with
            startup founders, including in the US.{" "}
            <Link href="/about" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-hover">
              About cuckoo
            </Link>
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
