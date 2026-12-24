import Image from "next/image";
import Link from "next/link";
import BriefLink from "@/components/ui/BriefLink";
import CallButton from "@/components/ui/CallButton";
import { projects } from "@/content/projects";

// Below sm only the first project shows, so the call to action stays near the top.
function Previews() {
  return (
    <ul className="fade-up grid gap-6 [animation-delay:120ms] lg:gap-8">
      {projects.map((p, i) => (
        <li key={p.name} className={i === 0 ? "" : "hidden sm:block"}>
          <Link href={p.page} className="card lift block overflow-hidden">
            <span className="relative block aspect-[1600/756]">
              <Image
                src={p.src}
                alt={`${p.name} homepage`}
                fill
                preload={i === 0}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="object-cover object-top"
              />
            </span>
            <span className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-line px-5 py-3">
              <span className="font-bold text-ink">{p.name}</span>
              <span className="text-sm text-muted">{p.tag}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="wrap grid grid-cols-1 items-center gap-12 pt-28 pb-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16"
    >
      <div className="fade-up">
        <h1 className="text-[2.75rem] leading-[1.02] font-bold tracking-[-0.045em] text-balance text-ink sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem]">
          Your idea, designed, built and <span className="hl">live in weeks</span>.
        </h1>
        <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-pretty text-muted sm:text-xl">
          Next.js landing pages in 2–3 weeks and MVPs in 3–4, for startup founders. You own all the code and design.
        </p>
        {/* mobile: equal-width stacked buttons on one edge; sm+: side by side */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
          <CallButton className="justify-center sm:justify-start">Book a free 15-min call</CallButton>
          <Link
            href="/#work"
            className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-base font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_1px_2px_rgb(24_24_27/0.2)] transition-colors hover:bg-ink/85"
          >
            See our work
          </Link>
        </div>
        <BriefLink className="mt-3 text-muted hover:text-accent" />
      </div>
      <Previews />
    </section>
  );
}
