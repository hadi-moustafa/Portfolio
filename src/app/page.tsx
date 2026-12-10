import type { Metadata } from "next";
import AboutTeaser from "@/components/AboutTeaser";
import Chapters from "@/components/Chapters";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import Packages from "@/components/Packages";
import PageTransition from "@/components/PageTransition";
import Problems from "@/components/Problems";
import Process from "@/components/Process";
import SiteFooter from "@/components/SiteFooter";
import Testimonials from "@/components/Testimonials";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Home: the tagline, then one coloured chapter per beat (build, market, fix, grow). */
export default function Home() {
  return (
    <PageTransition>
      <div className="flex flex-1 flex-col">
        <main id="main" className="flex-1">
          <Hero />
          <TrustStrip />
          <Problems />
          <Chapters />
          <Testimonials />
          <Packages />
          <Process />
          <AboutTeaser />
          <FAQ />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </PageTransition>
  );
}
