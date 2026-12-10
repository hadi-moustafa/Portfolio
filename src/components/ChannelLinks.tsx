import { contact } from "@/lib/links";
import { btnPrimary, btnSecondary, btnSecondaryOnDark } from "@/lib/styles";
import { InstagramIcon, LinkedInIcon, MailIcon } from "./SocialIcons";
import { WhatsAppIcon } from "./ui";

/** Direct contact: WhatsApp is primary (filled); Instagram, LinkedIn and email are secondary (outlined). */
export default function ChannelLinks({ onDark = false, stacked = false }: { onDark?: boolean; stacked?: boolean }) {
  const outline = onDark ? btnSecondaryOnDark : btnSecondary;
  return (
    <div className={`grid gap-3 ${stacked ? "" : "sm:grid-cols-2"}`}>
      <a href={contact.whatsappChat} className={btnPrimary} data-track="whatsapp">
        <WhatsAppIcon />
        WhatsApp
      </a>
      <a href={contact.instagramDM} className={outline}>
        <InstagramIcon />
        Instagram
      </a>
      <a href={contact.linkedin} className={outline}>
        <LinkedInIcon />
        LinkedIn
      </a>
      <a href={`mailto:${contact.email}`} className={outline}>
        <MailIcon />
        Email
      </a>
    </div>
  );
}
