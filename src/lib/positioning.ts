import { ph } from "./placeholder";

/**
 * Positioning: the single source of truth for who the site is for and what it sells.
 * Change the niche here and the hero, metadata, OG image and JSON-LD follow.
 *
 * Hero headline: since the 2026-12-10 redesign the H1 is the tagline itself
 * ("I build it. I market it. I fix it. I grow it.", set line by line in Hero.tsx).
 * `headline` is the plain-sentence version of the offer, used for descriptions.
 */
export const positioning = {
  /** Primary offer. ISP.NET is the proof. */
  offerName: "Billing & collections system",
  niche:
    "Subscriber billing and collections software for local internet providers and other subscription businesses (generators, water, cable, gyms, schools), replacing Excel and paper.",
  /** Secondary offer; other services are add-ons. */
  secondaryOffer: "Website + marketing launch for small businesses",

  headline: "Websites and systems that bring you customers, built, run and marketed by one person.",
  subheadline:
    "I'm Hadi. I build billing systems that get local ISPs and subscription businesses paid on time, and websites and ads that turn attention into actual customers. One person, start to finish, here in Lebanon.",

  primaryCta: "Chat on WhatsApp",
  secondaryCta: "Show me the proof",
  trustRow: ["Free 20-minute call", "Fixed price in writing", "Reply within 24 hours"],

  /** Hero availability badge. Leave `taking` as a placeholder to show plain "Available for projects". */
  availability: {
    taking: ph("N new projects"),
    month: ph("month"),
  },

  credibility: "Hadi Moustafa, software engineer and digital marketer, Lebanon",

  /** Hero H1, footer and OG brand line. */
  tagline: "I build it. I market it. I fix it. I grow it.",
} as const;
