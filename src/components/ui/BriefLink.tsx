import { BRIEF_URL } from "@/content/site";

// For founders who are not ready for a call.
export default function BriefLink({ className = "" }: { className?: string }) {
  return (
    <a href={BRIEF_URL} className={`inline-flex min-h-10 items-center font-medium underline underline-offset-4 ${className}`}>
      Or email a 3-line brief
    </a>
  );
}
