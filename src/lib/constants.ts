import { Instagram, Facebook, Youtube, Music } from "lucide-react";

/* ── WhatsApp ────────────────────────────────────────────────────
 * One number for every chat touchpoint on the site: the WhatsApp Business
 * line 055-996-6175, answered personally. It is also the tel: number
 * across the site. The automated intake bot (055-992-5725) is no longer
 * linked from anywhere on the site — owner decision: every visitor who
 * opens a chat reaches a human.
 * VITE_WHATSAPP_NUMBER overrides the number without a deploy.
 * Build links via src/lib/whatsapp.ts (chatLink / businessLink).
 */
export const WHATSAPP_BUSINESS_NUMBER: string =
  import.meta.env.VITE_WHATSAPP_NUMBER || "972559966175";

/* ── Course commerce ─────────────────────────────────────────────
 * Single product, single price (see PRODUCT.md: "One product, sold once").
 * The digital program is fully self-serve: purchase CTAs go straight to the
 * hosted Schooler (רב מסר) checkout. VITE_CHECKOUT_URL overrides the
 * destination without a deploy. Build the actual CTA href via
 * buildCheckoutUrl() (src/lib/checkout.ts) so utm/click-id attribution
 * carries through to the payment page.
 */
/** The product's one name, and the one short form copy uses after it —
    never "התוכנית", "הדרך לדירה" or other variants. */
export const COURSE_NAME = "המדריך המעשי לרכישת דירה";
export const COURSE_SHORT_NAME = "הקורס הדיגיטלי";
/** "To the course": ל + ה contracts in Hebrew, so never write `ל${COURSE_SHORT_NAME}`. */
export const TO_COURSE_LABEL = "לקורס הדיגיטלי";

export const COURSE_PRICE = 950;
/** Access period, months — matches the Schooler course setting (547 days). */
export const COURSE_ACCESS_MONTHS = 18;
/** Installments offered at checkout (Schooler: "תשלומים של עד 95₪ בחודש"). */
export const COURSE_INSTALLMENTS = 10;
export const COURSE_INSTALLMENT_PRICE = COURSE_PRICE / COURSE_INSTALLMENTS;
/** Ready-made copy: "18 חודשים" / "או 10 תשלומים של ₪95". */
export const COURSE_ACCESS_LABEL = `${COURSE_ACCESS_MONTHS} חודשים`;
export const COURSE_INSTALLMENTS_LABEL = `או ${COURSE_INSTALLMENTS} תשלומים של ₪${COURSE_INSTALLMENT_PRICE}`;
export const CHECKOUT_URL: string =
  import.meta.env.VITE_CHECKOUT_URL ||
  "https://my.schooler.biz/s/117502/KarnafNewProgram/t_JHrKI";

export const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/karnaf_nadlan/", label: "Instagram", hoverColor: "hover:bg-pink-500/20 hover:text-pink-600 hover:border-pink-500/50" },
  { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61563350768976", label: "Facebook", hoverColor: "hover:bg-blue-500/20 hover:text-blue-600 hover:border-blue-500/50" },
  { icon: Youtube, href: "https://www.youtube.com/@%D7%A7%D7%A8%D7%A0%D7%A3%D7%A0%D7%93%D7%9C%D7%9F", label: "YouTube", hoverColor: "hover:bg-red-500/20 hover:text-red-600 hover:border-red-500/50" },
  { icon: Music, href: "https://open.spotify.com/show/5aAgSHORYUNfYtxsxY3Dc8", label: "Spotify", hoverColor: "hover:bg-green-500/20 hover:text-green-600 hover:border-green-500/50" },
];

/** Registration page for the recurring free webinar (external landing page). */
export const WEBINAR_URL = "https://webinar.karnafnadlan.com";

/** Karnaf Analyst — the free market-data portal (city prices, price check vs real deals). */
export const ANALYST_URL = "https://analyst.karnafnadlan.com";

/** A link into the Analyst, tagged so its visits are attributed to this site. */
export const analystLink = (path: `/${string}`, campaign: string): string =>
  `${ANALYST_URL}${path}?utm_source=karnafnadlan.com&utm_medium=referral&utm_campaign=${encodeURIComponent(campaign)}`;

export const TIKTOK_URL = "https://www.tiktok.com/@karnaf.nadlan";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@%D7%A7%D7%A8%D7%A0%D7%A3%D7%A0%D7%93%D7%9C%D7%9F";
export const PHONE_NUMBER = "055-996-6175";
export const EMAIL = "karnaf.yazamut@gmail.com";
