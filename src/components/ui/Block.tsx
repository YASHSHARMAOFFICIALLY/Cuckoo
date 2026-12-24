// Heading on the left, content on the right: the body section of every inner page.
export function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line">
      <div className="wrap grid gap-6 py-14 sm:py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-balance text-ink sm:text-3xl">{title}</h2>
        <div className="max-w-3xl space-y-4 text-lg text-pretty text-muted">{children}</div>
      </div>
    </section>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Facts({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt className="font-semibold text-ink">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export const linkClass = "font-semibold text-accent underline underline-offset-4 hover:text-accent-hover";
