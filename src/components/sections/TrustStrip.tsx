const items = [
  { stat: "2–4", unit: "weeks", title: "Delivery", body: "Fixed timeline agreed before we start." },
  { stat: "∞", unit: "revisions", title: "Within scope", body: "We iterate until it is right." },
  { stat: "100%", unit: "yours", title: "Code and design", body: "No lock-in, no licensing fees." },
];

export default function TrustStrip() {
  return (
    <section aria-label="What you get" className="border-y border-line bg-paper">
      <ul className="wrap grid gap-6 py-10 sm:grid-cols-3 sm:gap-8">
        {items.map((i) => (
          <li key={i.title} className="flex items-center gap-4">
            <p className="flex w-28 shrink-0 flex-col items-center justify-center rounded-2xl bg-white px-4 py-3 text-accent shadow-card ring-1 ring-line">
              <span className="text-3xl leading-none font-bold tabular-nums">{i.stat}</span>
              <span className="mt-1 text-xs font-semibold text-muted">{i.unit}</span>
            </p>
            <div>
              <p className="font-bold text-ink">{i.title}</p>
              <p className="mt-0.5 text-base text-muted">{i.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
