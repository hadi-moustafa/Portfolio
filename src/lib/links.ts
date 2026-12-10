// Contact details and nav links, kept apart from content.ts so client
// components can import them without pulling content placeholders into JS.

/** The four chapters of the home page, in tagline order. */
export const pillarLinks = [
  { href: "/#build", label: "Build", hint: "Websites & systems" },
  { href: "/#market", label: "Market", hint: "Ads that bring messages" },
  { href: "/#fix", label: "Fix", hint: "Support & maintenance" },
  { href: "/#grow", label: "Grow", hint: "Social media" },
] as const;

export const navLinks = [
  ...pillarLinks.map(({ href, label }) => ({ href, label })),
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

/** /ar keeps its own single-page sections. */
export const arNavLinks = [
  { href: "/ar#services", label: "الخدمات" },
  { href: "/ar#process", label: "طريقة العمل" },
  { href: "/ar#contact", label: "تواصل" },
] as const;

/** Shown next to every CTA. Only promise what you can keep. */
export const responseTime = "24 hours";

/** Prefilled WhatsApp message (the [my business] part is for the visitor to fill in). */
export const whatsappPrefill = "Hi Hadi, I saw your website and I'd like to talk about [my business]";

export const contact = {
  email: "se.hadimoustafa@gmail.com",
  instagram: "https://instagram.com/se.hadimoustafa",
  instagramHandle: "@se.hadimoustafa",
  instagramDM: "https://ig.me/m/se.hadimoustafa",
  whatsapp: "https://wa.me/96181277281",
  /** Primary CTA: WhatsApp with a prefilled message. */
  whatsappChat: `https://wa.me/96181277281?text=${encodeURIComponent(whatsappPrefill)}`,
  github: "https://github.com/hadi-moustafa",
  linkedin: "https://linkedin.com/in/hadi-moustafa-3a30b3363",
  phone: "+961 81 277 281",
};
