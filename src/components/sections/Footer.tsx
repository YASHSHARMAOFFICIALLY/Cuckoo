import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { EMAIL, founder } from "@/content/site";

const pages = [
  { label: "Landing pages", href: "/services/landing-pages" },
  { label: "MVP development", href: "/services/mvp-development" },
  { label: "Monthly retainer", href: "/services/monthly-retainer" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "MVP cost calculator", href: "/tools/mvp-cost-calculator" },
  { label: "About", href: "/about" },
];

const socials = [
  {
    label: "X",
    href: founder.x,
    path: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.57l11.1 14.43Z",
  },
  {
    label: "LinkedIn",
    href: founder.linkedin,
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between">
        <Logo className="h-8" />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="inline-flex min-h-10 items-center text-base text-muted hover:text-accent">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <a href={`mailto:${EMAIL}`} className="mr-2 basis-full text-base text-muted sm:basis-auto transition-colors hover:text-accent">
            {EMAIL}
          </a>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-paper hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
                <path d={s.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
      <p className="wrap pb-10 text-sm text-muted">
        cuckoo is run by{" "}
        <a href={founder.site} className="underline underline-offset-4 hover:text-accent">
          {founder.name}
        </a>
        . Not affiliated with Cuckoo Pte Ltd (Singapore) or Cuckoo Design (Salford, UK).
      </p>
    </footer>
  );
}
