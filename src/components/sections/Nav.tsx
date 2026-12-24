"use client";

import { useState } from "react";
import Link from "next/link";
import CallButton from "@/components/ui/CallButton";
import Logo from "@/components/ui/Logo";

const links = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Cost calculator", href: "/tools/mvp-cost-calculator" },
];

// Toggles data-scrolled on <header> directly: no state, no re-render per scroll event.
function watchScroll(el: HTMLElement | null) {
  if (!el) return;
  const update = () => el.toggleAttribute("data-scrolled", window.scrollY > 24);
  update();
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <header ref={watchScroll} className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-white transition-colors duration-200 data-scrolled:border-line">
        <nav
          aria-label="Main"
          className="wrap flex h-16 items-center justify-between gap-6"
        >
          <Logo priority />
          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-base font-medium text-muted transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block">
            <CallButton size="sm">Book a call</CallButton>
          </div>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="grid size-10 place-items-center rounded-full lg:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden>
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </nav>
      </header>

      {/* outside <header> so the overlay covers the bar itself */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="fixed inset-0 z-[60] flex flex-col bg-white lg:hidden"
        >
          <div className="flex h-16 items-center justify-between px-5 sm:px-8">
            <Logo onClick={close} />
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              autoFocus
              className="grid size-10 place-items-center rounded-full"
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-1 flex-col items-center justify-center gap-8 px-5">
            <ul className="flex flex-col items-center gap-6">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="text-3xl font-semibold tracking-[-0.03em]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <CallButton className="w-full max-w-xs justify-center">Book a call</CallButton>
          </nav>
        </div>
      )}
    </>
  );
}
