import { MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/v2/Reveal";
import LeadForm, { LEAD_FORM_ID, type LeadFormSource } from "@/components/premium/LeadForm";
import { premiumLink } from "@/lib/whatsapp";
import { PHONE_NUMBER, WHATSAPP_BUSINESS_NUMBER } from "@/lib/constants";

/**
 * The closing section of /premium and of the home page: the ask on one
 * side, the shared LeadForm on the other. Its id is where every
 * "שיחת היכרות" button on the site lands.
 */
const LeadSection = ({
  title,
  body,
  source = "premium-investors",
}: {
  title: string;
  body: string;
  source?: LeadFormSource;
}) => (
  <section id={LEAD_FORM_ID} className="scroll-mt-20 bg-secondary py-section-md">
    {/* #contact is kept for links that already point at it. */}
    <span id="contact" className="block scroll-mt-20" aria-hidden />
    <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 md:px-6 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <h2 className="text-heading text-balance text-foreground">{title}</h2>
        <p className="mt-5 max-w-[46ch] text-lead text-muted-foreground">{body}</p>
        <div className="mt-8 flex flex-col gap-1">
          <a href={premiumLink()} target="_blank" rel="noopener noreferrer" className="btn-link">
            <MessageCircle size={18} aria-hidden />
            מעדיפים וואטסאפ? כתבו לנו עכשיו
          </a>
          <a href={`tel:+${WHATSAPP_BUSINESS_NUMBER}`} className="btn-link">
            <Phone size={18} aria-hidden />
            <span dir="ltr" className="tabular-nums">
              {PHONE_NUMBER}
            </span>
          </a>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="rounded-3xl bg-card p-6 md:p-8">
          <LeadForm source={source} />
        </div>
      </Reveal>
    </div>
  </section>
);

export default LeadSection;
