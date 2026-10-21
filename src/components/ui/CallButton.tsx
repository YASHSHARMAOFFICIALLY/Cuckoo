export const CALENDLY_URL = "https://calendly.com/buildwithyashx";

type Props = { children: React.ReactNode; size?: "sm" | "lg"; variant?: "accent" | "light"; className?: string };

export default function CallButton({ children, size = "lg", variant = "accent", className = "" }: Props) {
  const sm = size === "sm";
  return (
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/btn inline-flex items-center rounded-full font-semibold shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_1px_2px_rgb(24_24_27/0.12)] transition-[background-color,transform] duration-200 active:scale-[0.98] ${
        variant === "light" ? "bg-white text-accent hover:bg-tint" : "bg-accent text-white hover:bg-accent-hover"
      } ${
        sm ? "h-10 gap-2.5 pr-1.5 pl-4 text-sm" : "h-12 gap-3 pr-1.5 pl-5 text-base"
      } ${className}`}
    >
      {children}
      <span className={`grid place-items-center rounded-full ${variant === "light" ? "bg-accent/10" : "bg-white/20"} ${sm ? "size-7" : "size-9"}`} aria-hidden>
        <svg viewBox="0 0 16 16" fill="none" className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-px group-hover/btn:-translate-y-px">
          <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}
