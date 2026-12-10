import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps a page's content so route changes animate: a soft fade-up by default,
 * and a directional slide when a link sets transitionTypes={["nav-forward"]} or
 * ["nav-back"]. The header stays put (see globals.css). Browsers without the
 * View Transitions API simply navigate instantly.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "page-fade" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "page-fade" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
