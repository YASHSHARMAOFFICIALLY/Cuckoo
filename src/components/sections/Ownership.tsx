import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const items = [
  { title: "Full source code", body: "In your own GitHub repo, from the first commit.", svg: <path d="m8 7-5 5 5 5m8-10 5 5-5 5" {...stroke} /> },
  { title: "Figma files", body: "Every screen and component, ready for your next designer.", svg: <path d="M4 5h16v14H4zM4 10h16M10 10v9" {...stroke} /> },
  { title: "All assets", body: "Images, icons, fonts and copy, organized and handed over.", svg: <path d="M4 5h16v14H4zm0 11 5-5 4 4 3-3 4 4M15 9h.01" {...stroke} /> },
  { title: "Deployed in your accounts", body: "Hosting, domain and analytics set up under your name.", svg: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" {...stroke} /> },
];

export default function Ownership() {
  return (
    <section>
      <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          eyebrow="Ownership"
          title="Everything we make is yours." hl="yours"
          sub="No lock-in, no licensing, no code held hostage. When the project ends you walk away with all of it."
        />
        <Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {items.map((i) => (
              <li key={i.title} className="rounded-2xl bg-tint p-6 ring-1 ring-brand/15">
                <span className="grid size-11 place-items-center rounded-xl bg-white text-accent shadow-card">
                  <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
                    {i.svg}
                  </svg>
                </span>
                <p className="mt-4 font-bold text-ink">{i.title}</p>
                <p className="mt-1 text-base text-muted">{i.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
