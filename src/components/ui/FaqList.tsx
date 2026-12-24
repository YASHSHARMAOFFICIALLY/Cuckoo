import type { FaqItem } from "@/content/faq";

// Native <details>: accessible accordion, zero JS. openQuestion starts expanded.
export default function FaqList({ faqs, openQuestion }: { faqs: FaqItem[]; openQuestion?: string }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="group" open={f.q === openQuestion}>
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-bold text-ink">
            {f.q}
            <span className="relative size-4 shrink-0 text-muted" aria-hidden>
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-200 group-open:rotate-90" />
            </span>
          </summary>
          <p className="max-w-xl pb-6 text-muted">
            <strong className="font-semibold text-ink">{f.k}</strong>
            {f.a}
          </p>
        </details>
      ))}
    </div>
  );
}
