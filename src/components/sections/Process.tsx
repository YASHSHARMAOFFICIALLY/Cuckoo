import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const icon = "size-6";
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// [bold key phrase, rest]: short copy, key phrase emphasised
const steps = [
  {
    title: "Discovery call",
    key: "15 minutes.",
    body: "You share what you're building, we tell you honestly if we're a fit.",
    svg: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" {...stroke} />,
  },
  {
    title: "Design",
    key: "Figma designs",
    body: "for every page and flow. You review, we refine until it's right.",
    svg: <path d="M4 20l1-4L16 5a2.1 2.1 0 0 1 3 3L8 19l-4 1Zm9-13 3 3" {...stroke} />,
  },
  {
    title: "Build",
    key: "Preview links every few days",
    body: "while we turn the approved design into clean code.",
    svg: <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14" {...stroke} />,
  },
  {
    title: "Launch",
    key: "Live in your accounts,",
    body: "domain connected, fixes after go-live.",
    svg: <path d="M5 19c0-3 1-4 3-5m-1 5c-3 0-3-1-3-3m6-2-2-2c1-5 5-8 11-8 0 6-3 10-8 11l-1-1Zm4-6h.01" {...stroke} />,
  },
];

// Delivery windows stated in Services and FAQ: landing page 2–3 weeks, MVP 3–4 weeks.
const timeline = [
  { label: "Landing page", solid: 2, range: 1 },
  { label: "MVP", solid: 3, range: 1 },
];
const span = ["col-span-1", "col-span-2", "col-span-3"];

export default function Process() {
  return (
    <section id="process" className="bg-tint">
      <div className="wrap py-20 sm:py-24">
        <SectionHeading eyebrow="Process" title="From first call to live in four steps." hl="live" />
        <ol className="mt-14 grid gap-x-8 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative pb-10 pl-[4.75rem] last:pb-0 lg:pb-0 lg:pl-0">
              <Reveal>
                {/* thin connector: vertical on mobile, horizontal from lg */}
                {i < steps.length - 1 && (
                  <>
                    <span aria-hidden className="absolute top-16 -bottom-0 left-7 w-px bg-brand/30 lg:hidden" />
                    <span aria-hidden className="absolute top-7 left-[4.5rem] hidden h-px w-[calc(100%-5rem+2rem)] bg-brand/30 lg:block" />
                  </>
                )}
                <span className="absolute top-0 left-0 grid size-14 place-items-center rounded-full bg-white text-accent shadow-card ring-1 ring-brand/30 lg:static">
                  <svg viewBox="0 0 24 24" className={icon} aria-hidden>
                    {s.svg}
                  </svg>
                </span>
                <p className="text-5xl font-bold text-accent tabular-nums lg:mt-6" aria-hidden>
                  0{i + 1}
                </p>
                <h3 className="mt-1 text-xl font-bold text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 max-w-[18rem] text-base text-muted">
                  <strong className="font-semibold text-ink">{s.key}</strong> {s.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="card mt-16 p-6 sm:p-8">
          <h3 className="text-lg font-bold text-ink">How long it takes</h3>
          <div
            role="img"
            aria-label="Landing pages take 2 to 3 weeks. MVPs take 3 to 4 weeks."
            className="mt-6 space-y-5"
          >
            <div className="grid grid-cols-4 gap-2 text-xs font-semibold text-muted sm:pl-32" aria-hidden>
              {[1, 2, 3, 4].map((w) => (
                <span key={w} className="border-l border-line pl-2">Week {w}</span>
              ))}
            </div>
            {timeline.map((t) => (
              <div key={t.label} className="sm:flex sm:items-center sm:gap-4" aria-hidden>
                <p className="mb-1.5 text-sm font-bold text-ink sm:mb-0 sm:w-28 sm:shrink-0">{t.label}</p>
                <div className="grid h-9 flex-1 grid-cols-4 gap-2">
                  <span className={`${span[t.solid - 1]} flex items-center rounded-full bg-accent pl-4 text-sm font-semibold text-white`}>
                    {t.solid}–{t.solid + t.range} weeks
                  </span>
                  <span className="col-span-1 rounded-full border border-dashed border-brand bg-white/60" style={{ gridColumn: `span ${t.range}` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">Firm timeline agreed after the discovery call, before any work starts.</p>
        </Reveal>
      </div>
    </section>
  );
}
