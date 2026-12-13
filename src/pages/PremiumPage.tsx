import { ArrowLeft, Check, MessageCircle, Phone, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PageHero from "@/layouts/PageHero";
import { SectionDark } from "@/components/v2/Section";
import { Reveal } from "@/components/v2/Reveal";
import { StepRail, type RailStep } from "@/components/service/StepRail";
import DealRead from "@/components/premium/DealRead";
import LeadForm, { CTA_LABEL, LEAD_FORM_ID } from "@/components/premium/LeadForm";
import DealLedger from "@/components/home/DealLedger";
import { premiumLink } from "@/lib/whatsapp";
import { PHONE_NUMBER, WHATSAPP_BUSINESS_NUMBER } from "@/lib/constants";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { faqData } from "@/data/faq";
import SEOHead, {
  organizationSchema,
  premiumServiceSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "@/components/SEOHead";
import foundersImg from "@/assets/team/itamar-almog-about.webp";

/**
 * /premium — the page for "ליווי משקיעים". What it is and who it is for →
 * where a buyer loses money alone → the five steps → one deal read the way
 * the analyst reads it → clients → founders → questions → the form.
 * The form is the shared LeadForm (also on the home page and on the
 * campaign page /lp/premium). No price is published: it is set per deal
 * and given in the intro call.
 */

/* Every WhatsApp link on /premium opens the business line with the 1:1 opener. */
const WA_LINK = premiumLink();
const TEL_LINK = `tel:+${WHATSAPP_BUSINESS_NUMBER}`;

/* Accompaniment clients only — the ₪950 course never appears in this funnel. */
const premiumTestimonials = testimonials.filter((t) => t.service === "premium");
/* Lead with the story that carries a concrete number. */
const featuredStory =
  premiumTestimonials.find((t) => /\d/.test(t.metric ?? "")) ??
  premiumTestimonials.find((t) => t.metric) ??
  premiumTestimonials[0];
const otherStories = premiumTestimonials.filter((t) => t !== featuredStory);

/* Who else is at the table, and what each of them is paid to want. */
const table = [
  { who: "המוכר", wants: "רוצה את המחיר הגבוה ביותר" },
  { who: "היזם", wants: "רוצה למכור במחיר המחירון" },
  { who: "המתווך", wants: "רוצה שהעסקה תיסגר" },
  { who: "הבנק", wants: "רוצה למכור לכם משכנתא" },
];

/* The 2026 buyer's market, qualitatively (sources: research brief, Sep 2026).
   No figures here on purpose — only what holds without a date stamp. */
const marketTraps = [
  {
    num: "01",
    title: "מבצעי מימון שמסתירים את המחיר",
    body: "20/80, 10/90, הלוואות קבלן. מחיר המחירון נשאר במקום, וההנחה מתחבאת במימון. השאלה היא כמה הדירה שווה בלי המבצע.",
  },
  {
    num: "02",
    title: "מסירה רחוקה, הצמדה ואיחורים",
    body: "דירה על הנייר נמסרת לרוב בעוד שנתיים ויותר. כל סעיף הצמדה וכל חודש איחור הם כסף — וקוראים אותם לפני שחותמים.",
  },
  {
    num: "03",
    title: "שוק אחד, מחירים שונים",
    body: "המחירים התקררו, אבל לא בכל מקום באותה מידה. ממוצע ארצי לא יגיד לכם כמה שווה דירה ברחוב מסוים.",
  },
  {
    num: "04",
    title: "לקנות עכשיו או לחכות?",
    body: "הריבית התחילה לרדת, שכר הדירה ממשיך לעלות. אין תשובה כללית — יש תשובה למספרים שלכם.",
  },
];

/* The accompaniment journey — strategy → signature. What happens, and what
   the client walks away with from each step. */
const journey: RailStep[] = [
  {
    num: "01",
    title: "אסטרטגיה אישית",
    body: "שיחת עומק על היעד, התקציב, אופק הזמן ופרופיל הסיכון. מגורים או השקעה, דירה יד שנייה או על הנייר — מחליטים לפני שמחפשים.",
    outcome: "הגדרה ברורה של מה מחפשים, איפה, ועד איזה מחיר",
  },
  {
    num: "02",
    title: "איתור וניתוח עסקאות",
    body: "סורקים את השוק בשבילכם ומנתחים כל עסקה לפי נתונים — מחיר מול עסקאות אמת, תשואה, פוטנציאל וסיכון. מגיעות אליכם רק עסקאות ששוות את הזמן שלכם.",
    outcome: "ניתוח פיננסי לכל עסקה שעל השולחן",
  },
  {
    num: "03",
    title: "בדיקת נאותות",
    body: "לפני שמתחייבים בודקים את המצב המשפטי, התכנוני והפיננסי — וכל תנאי העסקה: תנאי התשלום והמימון, הצמדות, לוחות זמנים וסעיפי החוזה.",
    outcome: "החלטה בעיניים פקוחות, בלי הפתעות אחרי החתימה",
  },
  {
    num: "04",
    title: "משא ומתן",
    body: "נכנסים למשא ומתן לצדכם, מול מוכרים ויזמים, עם הנתונים ביד. יודעים מתי ללחוץ ומתי לעצור.",
    outcome: "הצעה שנשענת על מספרים, לא על תחושה",
  },
  {
    num: "05",
    title: "ליווי עד החתימה",
    body: "מלווים אתכם יד ביד עד הרגע שבו אתם חותמים על החוזה — ובטוחים שעשיתם את הצעד הנכון.",
    outcome: "אנליסט זמין בוואטסאפ לאורך כל הדרך",
  },
];

/* Self-selection — who this is for, before the form asks for anything. No
   minimum-equity number is published: the intro call is where fit gets decided. */
const fitFor = [
  "יש לכם הון עצמי זמין ואתם רוצים לרכוש נכס בישראל — להשקעה או למגורים — בשנה הקרובה",
  "אתם רוצים מישהו מקצועי לצדכם, לא במקומכם: ההחלטות נשארות שלכם, הנתונים והליווי שלנו",
  "אתם מעדיפים ליווי צמוד לאורך עסקה אמיתית על פני ללמוד הכל בעצמכם",
];
const notFor = [
  "מחפשים מישהו שיחליט במקומכם או יבטיח תשואה",
  "רוצים ״דיל חם״ בלי לבדוק אותו — אנחנו נבדוק, וגם נגיד כשלא כדאי",
];

const FORM_HREF = `#${LEAD_FORM_ID}`;

/** The one heading style for a section: centred, with an optional lead. */
const SectionHead = ({ title, lead, light = false }: { title: string; lead?: string; light?: boolean }) => (
  <Reveal className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
    <h2 className={`text-heading text-balance ${light ? "text-white" : "text-foreground"}`}>{title}</h2>
    {lead && (
      <p className={`mx-auto mt-5 max-w-[60ch] text-lead ${light ? "text-white/75" : "text-muted-foreground"}`}>{lead}</p>
    )}
  </Reveal>
);

const StoryCard = ({ t, onGrey = false }: { t: Testimonial; onGrey?: boolean }) => (
  <figure className={`flex h-full flex-col rounded-3xl p-7 md:p-8 ${onGrey ? "bg-card" : "bg-secondary"}`}>
    {t.metric && <p className="mb-4 text-title font-bold text-accent tabular-nums">{t.metric}</p>}
    <blockquote className="flex-1 text-body text-foreground">״{t.quote}״</blockquote>
    <figcaption className="mt-6">
      <span className="block font-semibold text-foreground">{t.name}</span>
      <span className="text-label text-muted-foreground">{t.role}</span>
    </figcaption>
  </figure>
);

const PremiumPage = () => {
  return (
    <>
      <SEOHead
        title="ליווי משקיעים בנדל״ן | מלווה אישי עד החתימה | קרנף נדל״ן"
        description="ליווי משקיעים אישי 1:1 ברכישת נכס להשקעה או למגורים: אסטרטגיה, איתור וניתוח עסקאות, בדיקת נאותות, משא ומתן וליווי עד החתימה. שיחת היכרות ללא עלות וללא התחייבות."
        path="/premium"
        keywords="ליווי משקיעים, ליווי משקיעי נדל״ן, מלווה משקיעים, ליווי השקעות נדל״ן, ליווי רכישת דירה להשקעה, ניתוח עסקאות נדל״ן, קרנף נדל״ן"
        jsonLd={[
          organizationSchema,
          premiumServiceSchema,
          faqPageSchema(faqData.premium),
          breadcrumbSchema([
            { name: "דף הבית", url: "/" },
            { name: "ליווי משקיעים", url: "/premium" },
          ]),
        ]}
      />

      <PageHero
        title="ליווי משקיעים"
        subtitle="מישהו בצד שלכם של השולחן. למוכר, ליזם, למתווך ולבנק יש אינטרס בעסקה. בליווי האישי, אנליסט נדל״ן מהצוות שלנו עובד רק בשבילכם: מניתוח העסקה, דרך המשא ומתן, ועד החתימה על החוזה."
        actions={
          <>
            <a href={FORM_HREF} className="btn-primary group w-full sm:w-auto">
              {CTA_LABEL}
              <ArrowLeft size={18} aria-hidden className="transition-transform group-hover:-translate-x-1" />
            </a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-link justify-center">
              <MessageCircle size={18} aria-hidden />
              או בוואטסאפ, עכשיו
            </a>
          </>
        }
        footnote="שיחת היכרות ללא עלות וללא התחייבות · חוזרים תוך 24 שעות"
        aside={
          <div className="hidden rounded-3xl bg-secondary p-8 lg:block">
            <p className="mb-5 text-title font-semibold text-foreground">מי יושב סביב השולחן</p>
            <ul className="mb-6 space-y-3">
              {table.map((row) => (
                <li key={row.who} className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                  <span className="font-semibold text-foreground">{row.who}</span>
                  <span className="text-label text-muted-foreground">{row.wants}</span>
                </li>
              ))}
            </ul>
            <p className="text-lead font-bold text-foreground">
              <span className="text-accent">אנחנו</span> בצד שלכם.
            </p>
            <p className="mt-1 text-label text-muted-foreground">בלי עמלה מיזם ובלי אינטרס בעסקה מסוימת.</p>
          </div>
        }
      />

      {/* What it is, and who it is for */}
      <section className="bg-secondary py-section-md">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <SectionHead
            title="מה זה ליווי משקיעים?"
            lead="ליווי אישי 1:1 ברכישת נכס, להשקעה או למגורים. אנליסט אחד שמכיר אתכם ואת המספרים שלכם, ועובר איתכם עסקה אמיתית מהשיחה הראשונה ועד החתימה. זה לא קורס ולא ייעוץ כללי."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="h-full rounded-3xl bg-card p-7 md:p-9">
                <h3 className="mb-6 text-title text-foreground">למי הליווי מתאים</h3>
                <ul className="space-y-4">
                  {fitFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-foreground">
                      <Check size={20} aria-hidden className="mt-1 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="h-full">
              <div className="h-full rounded-3xl bg-card p-7 md:p-9">
                <h3 className="mb-6 text-title text-foreground">ולמי לא</h3>
                <ul className="space-y-4">
                  {notFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-muted-foreground">
                      <X size={20} aria-hidden className="mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Where a buyer loses the advantage alone */}
      <section className="bg-background py-section-md">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <SectionHead
            title="הכוח עבר לקונים. רק צריך לדעת להשתמש בו."
            lead="הרבה דירות חדשות מחכות לקונים והמחירים התקררו. על הנייר זה שוק של קונים; בפועל, היתרון הולך למי שיודע לקרוא עסקה. אלה המקומות שבהם הוא הולך לאיבוד:"
          />
          <ol className="grid gap-6 md:grid-cols-2">
            {marketTraps.map((trap, i) => (
              <li key={trap.num}>
                <Reveal delay={(i % 2) * 0.08} className="h-full rounded-3xl bg-secondary p-7 md:p-9">
                  <span className="text-label font-semibold text-accent tabular-nums">{trap.num}</span>
                  <h3 className="mb-2 mt-3 text-title text-foreground">{trap.title}</h3>
                  <p className="text-muted-foreground">{trap.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The five steps — the page's one dark section */}
      <SectionDark size="md">
        <div className="mx-auto max-w-5xl px-5 md:px-6">
          <SectionHead
            light
            title="איך ליווי משקיעים עובד: חמישה שלבים"
            lead="מהשיחה הראשונה ועד החתימה, שלב אחרי שלב, עם אותו אנליסט."
          />
          <StepRail steps={journey} dark />
        </div>
      </SectionDark>

      {/* One illustrative deal, read the way the analyst reads it */}
      <DealRead />

      {/* Clients — accompaniment outcomes only */}
      <section className="bg-background py-section-md">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <SectionHead title="הם הגיעו לבד. יצאו עם דירה." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[featuredStory, ...otherStories].filter(Boolean).map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.08} className="h-full">
                <StoryCard t={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Signed deals — renders nothing until data/deals.ts has real ones */}
      <DealLedger />

      {/* Founders' note */}
      <section className="bg-secondary py-section-md">
        <div className="mx-auto max-w-5xl px-5 md:px-6">
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-14">
            <Reveal className="flex justify-center md:justify-start">
              <div className="aspect-[4/5] w-56 shrink-0 overflow-hidden rounded-3xl bg-card md:w-64">
                <img
                  src={foundersImg}
                  alt="איתמר נחליאל ואלמוג חכמה, מייסדי קרנף נדל״ן"
                  className="h-full w-full origin-[50%_70%] scale-[1.3] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mb-6 text-heading text-foreground">למה אנחנו עושים את זה</h2>
              <div className="space-y-4 text-lead text-foreground/85">
                <p>
                  ראינו יותר מדי אנשים טובים נכנסים לעסקה הכי גדולה בחיים שלהם לבד. סומכים על תחושת בטן, על
                  מודעה יפה, על ייעוץ כללי מהאינטרנט, ומשלמים על זה ביוקר.
                </p>
                <p>
                  בשביל זה בנינו את הליווי האישי: אנליסט אחד שמכיר אתכם ואת המספרים שלכם, ונמצא איתכם מהשיחה
                  הראשונה ועד החתימה. בלי למכור לכם עסקה ובלי לחץ.
                </p>
              </div>
              <p className="mt-6 font-semibold text-foreground">איתמר ואלמוג, קרנף נדל״ן</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Questions — also the page's FAQPage structured data */}
      <section className="bg-background py-section-md">
        <div className="mx-auto max-w-3xl px-5 md:px-6">
          <SectionHead title="שאלות נפוצות על ליווי משקיעים" />
          <Reveal>
            <Accordion type="single" collapsible className="border-t border-border">
              {faqData.premium.map((item, i) => (
                <AccordionItem key={item.question} value={`faq-${i}`} className="border-b border-border">
                  <AccordionTrigger className="min-h-[44px] py-5 text-right text-lead font-semibold text-foreground hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-body text-muted-foreground">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* The form. #contact is kept for links that already point at it. */}
      <section id={LEAD_FORM_ID} className="scroll-mt-20 bg-secondary py-section-md">
        <span id="contact" className="block scroll-mt-20" aria-hidden />
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 md:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-heading text-balance text-foreground">בואו נבדוק אם הליווי מתאים לכם</h2>
            <p className="mt-5 max-w-[46ch] text-lead text-muted-foreground">
              השאירו שם וטלפון, ומלווה משקיעים מהצוות יחזור אליכם לשיחת היכרות קצרה. נבין איפה אתם עומדים, ונגיד
              לכם בכנות אם ואיך נוכל לעזור.
            </p>
            <div className="mt-8 flex flex-col gap-1">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-link">
                <MessageCircle size={18} aria-hidden />
                מעדיפים וואטסאפ? כתבו לנו עכשיו
              </a>
              <a href={TEL_LINK} className="btn-link">
                <Phone size={18} aria-hidden />
                <span dir="ltr" className="tabular-nums">
                  {PHONE_NUMBER}
                </span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-3xl bg-card p-6 md:p-8">
              <LeadForm source="premium-investors" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default PremiumPage;
