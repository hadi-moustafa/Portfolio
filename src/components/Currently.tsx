import { currently } from "@/lib/content";
import { real } from "@/lib/placeholder";
import { T } from "./ui";

const icons = {
  Building: <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" />,
  Posting: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  Learning: <path d="M3 7l9-4 9 4-9 4zM7 9v5c0 1.5 2.2 3 5 3s5-1.5 5-3V9" />,
};

/** "Currently": a live-feeling strip of what Hadi is up to. Hidden until real. */
export default function Currently({ className = "" }: { className?: string }) {
  const items = real(currently, (c) => c.text);
  if (items.length === 0) return null;
  return (
    <div className={className}>
      <p className="eyebrow mb-3 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-teal animate-[pulse-dot_2s_infinite]" aria-hidden="true" />
        Currently
      </p>
      <ul className="grid gap-3 sm:grid-cols-3">
        {items.map((c) => (
          <li key={c.label} className="flex gap-3 rounded-xl border border-line bg-surface p-4">
            <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-teal-ink" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {icons[c.label]}
            </svg>
            <div>
              <div className="font-display text-sm font-semibold text-navy">{c.label}</div>
              <T as="p" className="text-[0.95rem]">{c.text}</T>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
