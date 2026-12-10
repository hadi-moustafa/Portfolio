import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import PageTransition from "./PageTransition";
import SiteFooter from "./SiteFooter";

/** Layout for every page other than the home page: breadcrumbs, content, footer. */
export default function PageShell({ crumbs, children, wide = false }: { crumbs: Crumb[]; children: ReactNode; wide?: boolean }) {
  return (
    <PageTransition>
      <div className="flex flex-1 flex-col">
        <main id="main" className={`mx-auto w-full flex-1 px-4 pt-6 pb-16 sm:px-6 lg:pt-10 lg:pb-24 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>
          <Breadcrumbs items={crumbs} />
          {children}
        </main>
        <SiteFooter />
      </div>
    </PageTransition>
  );
}
