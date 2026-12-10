// Shared class strings (safe to import from client components).
// Every button presses in on tap (.press) and lifts on hover (.lift, hover devices only).

const btnCore =
  "press lift inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-display font-semibold focus-visible:outline-offset-4";
const btnBase = `${btnCore} min-h-12 px-6`;
const coral = "bg-coral text-navy hover:bg-[#ff7d6f]";
/** Coral with navy text (never white on coral). */
export const btnPrimary = `${btnBase} ${coral}`;
/** Smaller coral button for the nav bar (still a 44px touch target). */
export const btnPrimaryCompact = `${btnCore} min-h-11 px-3.5 text-sm ${coral}`;
export const btnSecondary = `${btnBase} border-2 border-navy text-navy hover:bg-navy hover:text-offwhite`;
export const btnSecondaryOnDark = `${btnBase} border-2 border-offwhite/40 text-offwhite hover:border-offwhite hover:bg-offwhite/10`;
/** Navy button for coral backgrounds, where a coral button would vanish. */
export const btnNavy = `${btnBase} bg-navy text-offwhite hover:bg-[#1b2d42]`;
/** Teal text link with an arrow that never wraps onto its own line. */
export const textLink =
  "group/link inline-flex min-h-11 items-center gap-1 whitespace-nowrap font-semibold text-teal-ink underline-offset-4 transition-colors duration-200 hover:underline";
/** Arrow that nudges forward when its link is hovered. Put inside a textLink. */
export const linkArrow = "inline-block transition-transform duration-200 ease-[var(--ease-spring)] group-hover/link:translate-x-1";
/** Flat card: white on off-white, hairline border, no shadow. */
export const card = "rounded-xl border border-line bg-surface";
