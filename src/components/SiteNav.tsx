"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { arNavLinks, contact, navLinks, pillarLinks } from "@/lib/links";
import { btnPrimary, btnPrimaryCompact } from "@/lib/styles";
import { InstagramIcon, LinkedInIcon } from "./SocialIcons";
import WhatsAppIcon from "./WhatsAppIcon";
import Wordmark from "./Wordmark";

/**
 * Persistent top nav on every page.
 * Desktop: the four chapters (Build · Market · Fix · Grow), About, Contact, WhatsApp.
 * Mobile: wordmark + WhatsApp + a menu button that opens a full-screen sheet.
 * On phones the bar tucks away while scrolling down and comes back on scroll up.
 */
export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const ar = pathname.startsWith("/ar");
  const base = ar ? "/ar" : "/";
  const links = ar ? arNavLinks : navLinks;
  const lang = ar ? { href: "/", label: "English", hrefLang: "en" } : { href: "/ar", label: "عربي", hrefLang: "ar" };

  // Close the menu after navigating.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  // Hide-on-scroll-down / show-on-scroll-up, one rAF per frame at most.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (Math.abs(y - last) > 6) {
          setTucked(y > last && y > 160);
          last = y;
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the sheet is open: lock page scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const first = sheet.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === "Tab" && sheet.current) {
        const items = sheet.current.querySelectorAll<HTMLElement>("a, button");
        const a = items[0];
        const z = items[items.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={`sticky top-0 z-[100] border-b bg-offwhite/90 backdrop-blur-md transition-[transform,border-color] duration-300 ease-[var(--ease-out)] ${
          scrolled ? "border-line" : "border-transparent"
        } ${tucked && !open ? "max-lg:-translate-y-full" : ""}`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href={base} aria-label="se.hadi — home" className="press inline-flex min-h-11 items-center text-xl">
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 text-[0.95rem] font-medium lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="press relative inline-flex min-h-11 items-center rounded-lg px-3 text-navy hover:bg-navy/5 hover:text-teal-ink"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={contact.instagram}
              aria-label={`Instagram ${contact.instagramHandle}`}
              className="press flex h-11 w-11 items-center justify-center rounded-lg text-navy hover:bg-navy/5 hover:text-teal-ink"
            >
              <InstagramIcon />
            </a>
            <a
              href={contact.linkedin}
              aria-label="LinkedIn: Hadi Moustafa"
              className="press flex h-11 w-11 items-center justify-center rounded-lg text-navy hover:bg-navy/5 hover:text-teal-ink"
            >
              <LinkedInIcon />
            </a>
            <Link href={lang.href} hrefLang={lang.hrefLang} className="press inline-flex min-h-11 items-center rounded-lg px-3 text-navy hover:bg-navy/5 hover:text-teal-ink">
              {lang.label}
            </Link>
            <a href={contact.whatsappChat} data-track="whatsapp" className={`${btnPrimaryCompact} ml-2`}>
              <WhatsAppIcon className="h-4 w-4" />
              {ar ? "واتساب" : "WhatsApp me"}
            </a>
          </nav>

          <div className="flex items-center gap-1 lg:hidden">
            <a href={contact.whatsappChat} data-track="whatsapp" className={btnPrimaryCompact}>
              <WhatsAppIcon className="h-4 w-4" />
              {ar ? "واتساب" : "WhatsApp"}
            </a>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="press -mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-navy"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 8h16M4 16h10" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu sheet (mobile/tablet). Stays mounted so it can animate; inert while closed. */}
      <div
        ref={sheet}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={open}
        inert={!open}
        className="sheet on-dark dot-grid-dark fixed inset-0 z-[150] flex flex-col overflow-y-auto bg-navy text-offwhite lg:hidden"
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-4 sm:px-6">
          <Link href={base} onClick={close} aria-label="se.hadi — home" className="press sheet-item inline-flex min-h-11 items-center text-xl">
            <Wordmark light />
          </Link>
          <button
            type="button"
            onClick={() => {
              close();
              menuButton.current?.focus();
            }}
            aria-label="Close menu"
            className="press -mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-offwhite"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav aria-label="Main" className="flex flex-1 flex-col px-4 pt-4 pb-8 sm:px-6">
          {ar ? (
            <ul className="flex flex-col gap-1" dir="rtl" lang="ar">
              {links.map((l, i) => (
                <li key={l.href} className="sheet-item" style={{ "--i": i } as React.CSSProperties}>
                  <Link href={l.href} onClick={close} className="press flex min-h-14 items-center font-display text-3xl font-semibold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <ul className="flex flex-col">
                {pillarLinks.map((l, i) => (
                  <li key={l.href} className="sheet-item border-b border-offwhite/10" style={{ "--i": i } as React.CSSProperties}>
                    <Link href={l.href} onClick={close} className="press group flex min-h-[4.5rem] items-center gap-4 py-2">
                      <span className="font-display text-sm font-semibold text-teal tabular-nums">0{i + 1}</span>
                      <span className="flex flex-col">
                        <span className="font-display text-[2rem] leading-tight font-bold">
                          {l.label}
                          <span className="text-teal"> it.</span>
                        </span>
                        <span className="text-[0.95rem] text-offwhite/70">{l.hint}</span>
                      </span>
                      <span aria-hidden="true" className="ml-auto text-2xl text-teal transition-transform duration-200 group-active:translate-x-1">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 grid grid-cols-2 gap-x-4">
                {[
                  { href: "/about", label: "About me" },
                  { href: "/#process", label: "How it works" },
                  { href: "/#contact", label: "Contact" },
                  { href: "/engineering", label: "Engineering" },
                ].map((l, i) => (
                  <li key={l.href} className="sheet-item" style={{ "--i": 4 + i } as React.CSSProperties}>
                    <Link href={l.href} onClick={close} className="press flex min-h-12 items-center font-display text-lg font-medium text-offwhite/90">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="sheet-item mt-auto pt-8" style={{ "--i": 8 } as React.CSSProperties}>
            <a href={contact.whatsappChat} data-track="whatsapp" className={`${btnPrimary} w-full`}>
              <WhatsAppIcon />
              {ar ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
            </a>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <a href={contact.instagram} className="press inline-flex min-h-11 items-center gap-2 pr-2 text-[0.95rem] text-offwhite/85">
                  <InstagramIcon />
                  {contact.instagramHandle}
                </a>
                <a href={contact.linkedin} aria-label="LinkedIn: Hadi Moustafa" className="press flex h-11 w-11 items-center justify-center text-offwhite/85">
                  <LinkedInIcon />
                </a>
              </div>
              <Link href={lang.href} hrefLang={lang.hrefLang} onClick={close} className="press inline-flex min-h-11 items-center px-2 text-[0.95rem] text-offwhite/85">
                {lang.label}
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
