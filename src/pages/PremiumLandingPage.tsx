import { useEffect, useId, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import AccessibilityWidget from "@/components/AccessibilityWidget";
import { useToast } from "@/hooks/use-toast";
import { submitWebsiteLead } from "@/lib/leadSubmission";
import { getLeadContext } from "@/lib/leadContext";
import { isValidIsraeliPhone, PHONE_ERROR_MESSAGE } from "@/lib/validation";
import { setBottomBarHeight } from "@/lib/bottomBar";
import { useStillMotion } from "@/hooks/use-still-motion";
import HouseBuild from "@/components/premium/HouseBuild";
import LeadForm, { CTA_LABEL, LEAD_FORM_ID } from "@/components/premium/LeadForm";
import founders from "@/assets/team/founders-campaign.webp";
import { YEARS_EXPERIENCE } from "@/data/companyStats";
import mascotWelcome from "@/assets/mascot/mascot-welcome.webp";
import mascotThumbs from "@/assets/mascot/mascot-thumbsup.webp";
import logo from "@/assets/mascot/karnaf-logo.png";

/**
 * /lp/premium — the paid-social landing page for 1:1 investor
 * accompaniment. One job: a visitor from an ad leaves their details and an
 * investor-accompaniment advisor calls them back.
 *
 * Centred single column on an architect's sheet. The form comes right after
 * a short hero; below it a pinned frame draws a house stage by stage
 * (HouseBuild), then the founders, a client quote and a light closing band.
 * Ink on white, orange for the one action.
 * No figures on the page and no WhatsApp: the one action is leaving details,
 * and every button that leads to the form carries the same label.
 *
 * Standalone (no nav, popups or cross-sell) and noindex. Leads go through
 * the same submitWebsiteLead pipeline as /premium (CRM + Make → the premium
 * backup sheet and the shared accompaniment sheet), with their own source
 * so the shared sheet shows the campaign and the ad (utm_content).
 */


const FORM_ID = LEAD_FORM_ID;

const ink = "text-foreground";
const muted = "text-muted-foreground";

const scrollToForm = () => {
  const el = document.getElementById(FORM_ID);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => el.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true }), 500);
};

/* Architect's sheet behind the page; its tint follows the house as it is
   built (white → light grey). Fixed and pointer-events-none. */
const SHEET_FROM = [255, 255, 255];
const SHEET_TO = [245, 245, 247];

const PremiumLandingPage = () => {
  const still = useStillMotion();
  const sheetRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLElement>(null);
  const [formInView, setFormInView] = useState(true);
  const [closeInView, setCloseInView] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = formRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => (e.target === el ? setFormInView(e.isIntersecting) : setCloseInView(e.isIntersecting))),
      { threshold: 0.1 }
    );
    io.observe(el);
    if (closeRef.current) io.observe(closeRef.current);
    const onScroll = () => setScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const showBar = scrolled && !formInView && !closeInView;
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setBottomBarHeight("lp-premium-bar", showBar && mobile ? 80 : 0);
    return () => setBottomBarHeight("lp-premium-bar", 0);
  }, [showBar]);

  const tintSheet = (p: number) => {
    if (!sheetRef.current) return;
    const c = SHEET_FROM.map((v, i) => Math.round(v + (SHEET_TO[i] - v) * p));
    sheetRef.current.style.backgroundColor = `rgb(${c.join(" ")})`;
  };

  return (
    <div className="relative isolate min-h-screen">
      <SEOHead
        title="שיחת היכרות עם מלווה משקיעים | קרנף נדל״ן"
        description="ליווי אישי ברכישת נכס להשקעה או למגורים: אסטרטגיה, בדיקת עסקאות, משא ומתן וליווי עד החתימה. השאירו פרטים לשיחת היכרות אישית ללא עלות וללא התחייבות."
        path="/lp/premium"
        noindex
      />

      {/* architect's sheet */}
      <div
        ref={sheetRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-white"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(hsl(240 6% 83% / 0.35) 1px, transparent 1px), linear-gradient(90deg, hsl(240 6% 83% / 0.35) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse 85% 75% at 50% 55%, #000 35%, transparent 90%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 55%, #000 35%, transparent 90%)",
          }}
        />
      </div>

      <main
        id="main-content"
        className="text-center lg:mx-auto lg:grid lg:max-w-[88rem] lg:grid-cols-[minmax(26rem,33rem)_minmax(0,1fr)] lg:gap-10 lg:px-8 xl:gap-16"
      >
        {/* right on desktop: everything needed to leave details, always in view */}
        <div className="mx-auto max-w-[34rem] px-5 pt-7 sm:pt-10 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:w-full lg:max-w-none lg:flex-col lg:overflow-y-auto lg:px-0 lg:py-5 lg:[justify-content:safe_center]">
          {/* brand */}
          <Link
            to="/"
            className="rise-in inline-flex items-center gap-2.5 self-center rounded-full border border-border bg-white/85 py-1.5 pe-4 ps-1.5"
            aria-label="קרנף נדל״ן, לדף הבית"
          >
            <img src={logo} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-contain" />
            <span className={`text-body font-semibold ${ink}`}>קרנף נדל״ן</span>
          </Link>

          <h1
            className={`rise-in mx-auto mt-8 max-w-[24rem] text-balance text-heading sm:max-w-none lg:mt-5 [@media(min-width:1024px)_and_(max-height:820px)]:mt-3 ${ink}`}
            style={{"--d":"0.08s" } as React.CSSProperties}
          >
            מלווה משקיעים אישי, לצדכם עד החתימה
          </h1>
          <span
            aria-hidden
            className="rise-in mx-auto mt-5 block h-[3px] w-10 rounded-full bg-accent lg:mt-4"
            style={{ "--d": "0.16s" } as React.CSSProperties}
          />
          <p
            className={`rise-in mx-auto mt-5 max-w-[28rem] text-pretty text-body leading-[1.8] lg:mt-4 lg:text-body lg:leading-[1.7] [@media(min-width:1024px)_and_(max-height:820px)]:hidden ${muted}`}
            style={{ "--d": "0.2s" } as React.CSSProperties}
          >
            לכל צד בעסקת נדל״ן יש אינטרס משלו. מלווה המשקיעים של קרנף נדל״ן מייצג רק אתכם, מהשיחה הראשונה ועד החתימה.
          </p>

          {/* form, with the rhino pointing at it */}
          <section
            id={FORM_ID}
            ref={formRef}
            aria-labelledby="form-title"
            className="relative mt-28 scroll-mt-28 rounded-3xl sm:mt-36 lg:mt-20 lg:shrink-0 lg:px-6 lg:pb-4 lg:pt-6 border border-border/70 bg-white px-6 pb-7 pt-10 shadow-depth-3 sm:px-8 sm:pb-8"
          >
            <motion.img
              src={mascotWelcome}
              alt="הקרנף של קרנף נדל״ן מצביע על הטופס"
              width={362}
              height={500}
              className="pointer-events-none absolute -top-[7.6rem] right-1 h-[9.5rem] w-auto select-none lg:-top-[4.9rem] lg:h-[6rem] drop-shadow-[0_8px_12px_hsl(217_40%_20%/0.15)] sm:right-3"
              initial={still ? false : { opacity: 0, transform: "translate3d(0, 14px, 0)" }}
              animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            />
            <h2 id="form-title" className={`text-title leading-snug lg:mb-4 lg:text-lead ${ink}`}>
              השאירו פרטים לשיחת היכרות
            </h2>
            <p className={`mx-auto mb-7 mt-2 max-w-[24rem] text-pretty text-body leading-relaxed lg:hidden ${muted}`}>
              זה כל מה שצריך. מלווה משקיעים מהצוות שלנו יחזור אליכם לשיחה אישית, ללא עלות וללא התחייבות.
            </p>
            <LeadForm source="premium-campaign" />
          </section>
        </div>

        {/* left on desktop: the house, then who we are */}
        <div className="min-w-0">
        {/* the house, drawn stage by stage */}
        <div className="mt-20 lg:mt-0">
          <HouseBuild onProgress={tintSheet} />
        </div>

        {/* founders */}
        <section aria-labelledby="founders-title" className="mx-auto mt-12 max-w-[34rem] px-5 lg:mt-4">
          <h2 id="founders-title" className={`text-balance text-heading ${ink}`}>
            מי עומד מאחורי קרנף נדל״ן
          </h2>
          <figure className="mt-8">
            <div className="relative mx-auto aspect-[760/820] w-full max-w-[24rem] overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] bg-secondary">
              <img
                src={founders}
                alt="איתמר נחליאל ואלמוג חכמה, מייסדי קרנף נדל״ן"
                width={760}
                height={820}
                loading="lazy"
                decoding="async"
                className="absolute inset-x-0 bottom-0 h-[94%] w-full object-contain object-bottom"
              />
            </div>
          </figure>
          <div className={`mx-auto mt-7 max-w-[30rem] space-y-4 text-pretty text-body leading-[1.85] ${muted}`}>
            <p>
              התחלנו להשקיע בנדל״ן כשעוד שירתנו כקצינים בצה״ל. מאז צברנו{" "}
              <span className={`font-semibold ${ink}`}>מעל {YEARS_EXPERIENCE} שנות ניסיון</span>, והשקענו בעצמנו כמעט
              בכל סוג של עסקת נדל״ן, בארץ ובחו״ל: יד שנייה ושיפוץ, דירות מקבלן, התחדשות עירונית, קרקעות ויזמות.
            </p>
            <p>
              בדרך ראינו מקרוב <span className={`font-semibold ${ink}`}>מאות עסקאות</span> ולמדנו לזהות מה עובד ומה עולה
              ביוקר. בליווי תקבלו את הניסיון הזה, כדי שלא תצטרכו לשלם עליו שכר לימוד.
            </p>
          </div>
          <p className={`mt-5 text-body font-semibold ${ink}`}>איתמר ואלמוג</p>
        </section>

        <figure className="mx-auto mt-20 max-w-[34rem] px-5">
          <div className="rounded-3xl bg-secondary px-6 py-8">
            <blockquote className={`mx-auto max-w-[28rem] text-body leading-[1.85] ${ink}`}>
              ״אחרי שנים של חשיבה על השקעה בנדל״ן, סוף סוף מצאתי את האנשים הנכונים. הניתוח הפיננסי שקיבלתי היה מדויק,
              והליווי האישי גרם לי להרגיש שאני לא לבד בתהליך.״
            </blockquote>
            <figcaption className={`mt-4 text-body ${muted}`}>אירית מ., משקיעה בנדל״ן</figcaption>
          </div>
        </figure>
        <p className={`hidden pb-10 pt-14 text-label lg:block ${muted}`}>
          <Link to="/privacy" className="underline-offset-4 hover:text-foreground hover:underline">
            מדיניות פרטיות
          </Link>
          <span className="mx-3" aria-hidden>
            |
          </span>
          <Link to="/" className="underline-offset-4 hover:text-foreground hover:underline">
            לאתר קרנף נדל״ן
          </Link>
        </p>
        </div>
      </main>

      {/* close: a deeper shade of the same paper, never a jump to dark */}
      <section
        ref={closeRef}
        className="relative mt-32 bg-secondary px-5 pb-28 pt-px text-center md:pb-14 lg:hidden"
        aria-labelledby="close-title"
      >
        <div className="mx-auto max-w-[34rem]">
          <img
            src={mascotThumbs}
            alt=""
            width={500}
            height={281}
            loading="lazy"
            decoding="async"
            className="mx-auto -mt-24 h-36 w-auto"
          />
          <h2 id="close-title" className={`mt-4 text-balance text-heading ${ink}`}>
            השאירו פרטים, ואת השאר נעשה יחד
          </h2>
          <p className={`mx-auto mt-3 max-w-[26rem] text-pretty leading-[1.75] ${muted}`}>
            שיחת היכרות אישית עם מלווה משקיעים, ללא עלות וללא התחייבות.
          </p>
          <button
            type="button"
            onClick={scrollToForm}
            className="btn-primary mt-8 w-full max-w-[22rem]"
          >
            {CTA_LABEL}
          </button>
        </div>
        <p className={`mt-12 text-label ${muted}`}>
          <Link to="/privacy" className="underline-offset-4 hover:text-foreground hover:underline">
            מדיניות פרטיות
          </Link>
          <span className="mx-3" aria-hidden>
            |
          </span>
          <Link to="/" className="underline-offset-4 hover:text-foreground hover:underline">
            לאתר קרנף נדל״ן
          </Link>
        </p>
      </section>

      {/* mobile: one bar back to the form once it has scrolled away */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden"
            initial={{ transform: "translateY(100%)" }}
            animate={{ transform: "translateY(0%)" }}
            exit={{ transform: "translateY(100%)" }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          >
            <button
              type="button"
              onClick={scrollToForm}
              className="btn-primary w-full"
            >
              {CTA_LABEL}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AccessibilityWidget />
    </div>
  );
};

export default PremiumLandingPage;
