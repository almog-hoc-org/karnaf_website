import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { pinuiCourse } from "@/data/courses";
import SEOHead, {
  courseSchema,
  organizationSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "@/components/SEOHead";
import { BookOpen, FileText, MessageCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import VimeoEmbed from "@/components/course/VimeoEmbed";
import FitQuiz from "@/components/rich-media/FitQuiz";
import TestimonialVideoCard from "@/components/rich-media/TestimonialVideoCard";
import { testimonials } from "@/data/testimonials";
import { faqData } from "@/data/faq";
import { TOTAL_PARTS, TOTAL_CHAPTERS } from "@/data/courseStats";
import { COURSE_PRICE, CHECKOUT_URL, COURSE_ACCESS_LABEL, COURSE_INSTALLMENTS_LABEL } from "@/lib/constants";
import { buildCheckoutUrl } from "@/lib/checkout";
import PricingCard from "@/components/course/PricingCard";
import PriceContext from "@/components/course/PriceContext";
import MistakeCards from "@/components/course/MistakeCards";
import NotYourFault from "@/components/course/NotYourFault";
import AssuranceBlock from "@/components/course/AssuranceBlock";
import FinalClose from "@/components/course/FinalClose";
import CoursePriceBar from "@/components/course/CoursePriceBar";
import WebinarCapture from "@/components/WebinarCapture";
import { Reveal } from "@/components/v2/Reveal";
import { SectionDark } from "@/components/v2/Section";
import SyllabusRoute from "@/components/course/SyllabusRoute";
import { useSectionView } from "@/hooks/use-section-view";
import {
  gaFaqOpen,
  gaBeginCheckout,
  type CheckoutCtaLocation,
} from "@/lib/analytics";
import { trackInitiateCheckout } from "@/lib/pixel";
import foundersImg from "@/assets/team/itamar-almog-about.webp";
import {
  TOTAL_CLIENTS_STAT,
  TOTAL_CLIENTS_LABEL,
  YEARS_EXPERIENCE_STAT,
  YEARS_EXPERIENCE_LABEL,
  COURSE_STUDENTS_STAT,
  COURSE_STUDENTS_LABEL,
  ACTIVE_SINCE,
} from "@/data/companyStats";

/*
 * Sales page for the full course:
 * hero → explainer video → the syllabus as a route you travel
 * (SyllabusRoute, the page's one dark block and its one scroll effect) →
 * the four costs of the mistake → relief (not your fault) → the founders →
 * proof sentence → testimonials → self-selection (quiz) → price → safety →
 * objections → the other two doors (pinui-binui course, accompaniment) →
 * the close → the free webinar for whoever is not buying today.
 */

/** Vimeo id of the program explainer shown right under the hero. */
const COURSE_VIDEO_ID = "1213042212";

/* Advertised numbers — single source of truth in courseStats.ts */

/* Program section — compact feature strip. */
const featureStrip = [
  { icon: BookOpen, text: "שיעורים קצרים וחדים של 3-10 דקות, צעד אחר צעד — מהתקציב ועד המפתח" },
  { icon: FileText, text: "מסמכים, תבניות ובוחני ידע בסוף כל פרק" },
  { icon: MessageCircle, text: "שאלה לפני שרוכשים? עונים בוואטסאפ, בלי לחץ מכירתי" },
];

const courseTestimonials = testimonials.filter((t) => t.service === "course");
const premiumTestimonials = testimonials.filter((t) => t.service === "premium");

/**
 * Every in-page CTA goes straight to the hosted checkout (owner decision).
 * The href starts as the plain checkout URL so the button works before
 * React hydrates, then upgrades to the attribution-enriched URL. Each one
 * reports its own position so we can still see which section closes.
 */
const CheckoutCta = ({
  label,
  location,
  align = "center",
}: {
  label: string;
  location: CheckoutCtaLocation;
  align?: "center" | "start";
}) => {
  const [href, setHref] = useState(CHECKOUT_URL);

  useEffect(() => {
    setHref(buildCheckoutUrl());
  }, []);

  return (
    <div className={align === "center" ? "text-center mt-8" : ""}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-no-btn-track
        className="inline-block w-full sm:w-auto"
        onClick={() => {
          trackInitiateCheckout(location);
          gaBeginCheckout(location);
        }}
      >
        <Button
          size="lg"
          className="group bg-accent hover:bg-accent-hover text-accent-foreground font-bold text-body px-8 py-6 rounded-full gap-2 transition-all w-full sm:w-auto active:scale-[0.98]"
        >
          {label}
          <span
            aria-hidden
            className="inline-block transition-transform group-hover:-translate-x-1"
          >
            ←
          </span>
        </Button>
      </a>
    </div>
  );
};

const CoursePage = () => {
  // Hero CTA: plain URL for the pre-hydration render, enriched after.
  const [heroCheckoutHref, setHeroCheckoutHref] = useState(CHECKOUT_URL);
  useEffect(() => {
    setHeroCheckoutHref(buildCheckoutUrl());
  }, []);

  const mistakeRef = useSectionView<HTMLElement>("mistake");
  const notYourFaultRef = useSectionView<HTMLElement>("not_your_fault");
  const storyRef = useSectionView<HTMLDivElement>("story");
  const curriculumRef = useSectionView<HTMLDivElement>("curriculum");
  const testimonialsRef = useSectionView<HTMLElement>("testimonials");
  const quizRef = useSectionView<HTMLElement>("quiz");
  const priceRef = useSectionView<HTMLElement>("price_context");
  const closeRef = useSectionView<HTMLDivElement>("final_close");

  return (
    <>
      <SEOHead
        title="המדריך המעשי לרכישת דירה — קורס דיגיטלי מהתקציב ועד החתימה | קרנף נדל״ן"
        description={`קורס דיגיטלי לרכישת דירה: 3 חלקים ו-15 פרקים שמכסים את כל הדרך, בשיעורים קצרים של 3-10 דקות. ₪950, גישה מיידית ל-${COURSE_ACCESS_LABEL} — לגמרי בקצב שלכם.`}
        path="/course"
        keywords="קורס נדל״ן, קורס נדל״ן דיגיטלי, המדריך המעשי לרכישת דירה, הדרך לדירה, דירה ראשונה, מס רכישה, השקעה בנדל״ן"
        jsonLd={[
          organizationSchema,
          courseSchema,
          breadcrumbSchema([
            { name: "דף הבית", url: "/" },
            { name: "המדריך המעשי לרכישת דירה", url: "/course" },
          ]),
          faqPageSchema(faqData.course),
        ]}
      />

      {/* S1 — Hero: name the moment they're living in, not the product.
          Cream and type, like the home page; the one dark island on this
          page is the syllabus route below. */}
      <section className="relative bg-background pt-32 pb-section-sm lg:pt-40">
        <div className="container mx-auto px-5 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="rise-in" style={{ "--d": "0s" } as CSSProperties}>
              {/* One approved headline — each line nowrap so the split stays
                  exactly two lines; the narrow-viewport size guard keeps the
                  longer first line on one row. */}
              <h1 className="text-heading max-[380px]:text-heading md:text-display text-foreground mb-7">
                <span className="whitespace-nowrap">לעסקה הגדולה בחיים</span>
                <br />
                <span className="text-accent whitespace-nowrap">מגיעים מוכנים</span>
              </h1>
            </div>

            <div className="rise-in" style={{ "--d": "0.1s" } as CSSProperties}>
              <p className="text-lead lg:text-title leading-relaxed max-w-2xl mx-auto mb-8 text-foreground/85">
                ב-2026 כוח המיקוח עבר לקונים — אבל רק למי שיודע לבדוק מחיר, לקרוא
                מבצע מימון ולהתמקח עם מספרים. ״המדריך המעשי לרכישת דירה״ מכניס
                אתכם לחדר עם הידע, השיטה והביטחון של הצד שהגיע מוכן.
              </p>
            </div>

            <div className="rise-in" style={{ "--d": "0.2s" } as CSSProperties}>
              <a
                href={heroCheckoutHref}
                target="_blank"
                rel="noopener noreferrer"
                data-no-btn-track
                className="inline-block w-full sm:w-auto"
                onClick={() => {
                  trackInitiateCheckout("hero");
                  gaBeginCheckout("hero");
                }}
              >
                <Button
                  size="lg"
                  className="group inline-flex items-center gap-3 bg-accent hover:bg-accent-hover text-accent-foreground font-bold text-body md:text-lead px-10 py-6 rounded-full transition-all w-full sm:w-auto active:scale-[0.98]"
                >
                  קחו אותי לקורס
                  <span aria-hidden className="inline-block transition-transform group-hover:-translate-x-1">←</span>
                </Button>
              </a>
              <p className="text-label mt-4 text-muted-foreground">
                <bdi dir="ltr" className="tabular-nums">₪{COURSE_PRICE.toLocaleString("en-US")}</bdi> {COURSE_INSTALLMENTS_LABEL} · {TOTAL_PARTS} חלקים, {TOTAL_CHAPTERS} פרקים · גישה מלאה ל-{COURSE_ACCESS_LABEL}
              </p>
              <a
                href="#program"
                className="mt-2 mx-auto flex w-fit items-center gap-2 font-semibold text-foreground/85 hover:text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground min-h-[44px]"
              >
                קודם לראות מה יש בפנים: לסילבוס המלא
                <span aria-hidden>←</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* S1.5 — the explainer video, in the classic VSL position right
          under the hero. Click-to-play facade: nothing loads from Vimeo
          until the visitor asks for it. */}
      <section className="bg-background pb-section-md">
        <div className="container mx-auto px-6 max-w-4xl">
          <Reveal>
            <h2 className="text-heading font-bold text-foreground text-center mb-3">
              רגע לפני שממשיכים, צפו בזה
            </h2>
            <p
              className="text-center mb-8 leading-relaxed text-muted-foreground"
            >
              שתי דקות על הקורס: מה יש בפנים, איך הוא בנוי ולמי הוא מתאים.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <VimeoEmbed videoId={COURSE_VIDEO_ID} title="המדריך המעשי לרכישת דירה — הסבר על הקורס" />
          </Reveal>
        </div>
      </section>

      {/* Program — what's inside: structure + open syllabus, right under
          the video. id="program" is the hero's second door ("see what's
          inside first") beside the checkout CTA. */}
      <SectionDark id="program" size="md" glow="top-end" className="pb-4 md:pb-6">
        <div ref={curriculumRef} className="container mx-auto px-6 max-w-5xl">
          <Reveal>
            <h2 className="text-heading text-white mb-5 text-center">
              <span className="whitespace-nowrap">{TOTAL_PARTS} חלקים.</span>{" "}
              <span className="whitespace-nowrap">{TOTAL_CHAPTERS} פרקים.</span>
              <br />
              כל הדרך — בלי לדלג על שלב.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p
              className="text-lead mb-10 leading-relaxed text-center max-w-2xl mx-auto"
              style={{ color: "hsl(0 0% 100% / 0.72)" }}
            >
              כל שלב בדרך מכוסה לעומק — מהתקציב, דרך החיפוש, הבדיקות והמשא
              ומתן, ועד המפתח — בשיעורים קצרים וחדים של 3 עד 10 דקות.
              מתקדמים צעד־צעד, בלי עומס, ותמיד יודעים מה הצעד הבא.
            </p>
          </Reveal>

          {/* Compact feature strip */}
          <Reveal delay={0.12}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-10">
              {featureStrip.map((f) => (
                <div
                  key={f.text}
                  className="flex flex-col items-center text-center gap-3 rounded-xl px-4 py-4 border text-label leading-snug"
                  style={{
                    backgroundColor: "hsl(0 0% 100% / 0.04)",
                    borderColor: "hsl(0 0% 100% / 0.12)",
                    color: "hsl(0 0% 100% / 0.85)",
                  }}
                >
                  <f.icon size={18} className="text-accent shrink-0" />
                  <span>{f.text}</span>
                </div>
              ))}
            </div>
          </Reveal>

        </div>
      </SectionDark>

      {/* The route — the syllabus as a journey (pinned on desktop, swipe on
          phones), then the section's checkout CTA. */}
      <section className="relative bg-[hsl(var(--ink))] pb-section-md -mt-px">
        <SyllabusRoute />
        <div className="container mx-auto px-6">
          <CheckoutCta label="פותחים גישה לכל השיעורים" location="curriculum" />
        </div>
      </section>

      {/* S3 — the price of the mistake (the emotional engine) */}
      <section ref={mistakeRef} className="py-section-md bg-background">
        <div className="container mx-auto px-6 max-w-5xl">
          <Reveal>
            <h2 className="text-heading text-foreground mb-5 text-center max-w-3xl mx-auto">
              טעות בדירה לא מרגישים ביום&nbsp;החתימה.
              <br />
              <span className="text-accent">מרגישים אותה עשר שנים.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-lead text-muted-foreground mb-10 leading-relaxed text-center max-w-2xl mx-auto">
              אף אחד לא מתכנן לשלם 100,000&nbsp;₪ מיותרים. זה פשוט קורה — למי שלא
              ידע מה לבדוק.
            </p>
          </Reveal>
          <MistakeCards />
        </div>
      </section>

      {/* S3.5 — relief: nobody taught you this; buying right is a
          learnable skill. The bridge from fear to agency. */}
      <section
        ref={notYourFaultRef}
        className="py-section-sm bg-secondary"
      >
        <div className="container mx-auto px-6 max-w-3xl">
          <NotYourFault />
        </div>
      </section>

      {/* S4 — the founders' story: empathy that earns authority */}
      <section className="bg-secondary py-section-md">
        <div ref={storyRef} className="mx-auto grid max-w-5xl items-center gap-10 px-5 md:grid-cols-[auto_1fr] md:gap-14 md:px-6">
          <Reveal className="flex justify-center md:justify-start">
            <figure className="w-56 shrink-0 md:w-72">
              <img
                src={foundersImg}
                alt="איתמר נחליאל ואלמוג חכמה, מייסדי קרנף נדל״ן"
                width={1080}
                height={1350}
                className="h-auto w-full rounded-3xl"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="mt-3 text-center text-label text-muted-foreground">
                איתמר נחליאל ואלמוג חכמה, מייסדי קרנף נדל״ן
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-heading text-balance text-foreground">
              את הניסיון הזה צברנו בשטח, עסקה אחרי&nbsp;עסקה.
            </h2>
            <p className="mt-5 max-w-[56ch] text-lead text-muted-foreground">
              אנחנו בתוך שוק הנדל״ן מאז {ACTIVE_SINCE}: מהעסקה הראשונה שעשינו בעצמנו ועד {TOTAL_CLIENTS_STAT} הלקוחות
              והתלמידים שעברו אצלנו. אחרי מאות ליוויים וניתוחי עסקאות לומדים לזהות מהר מחיר מנופח, תמהיל שגוי
              וסעיף בעייתי בחוזה. את כל הניסיון הזה ארזנו לשיטה אחת, והיא כולה בתוך ״המדריך המעשי לרכישת דירה״.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Authority strip — the proof numbers, placed right before the
          human proof (testimonials) per the owner's direction. */}
      <section className="py-section-sm bg-secondary">
        <div className="container mx-auto px-6">
          <Reveal>
            <p className="text-heading leading-snug text-foreground text-center text-balance max-w-3xl mx-auto">
              <strong className="tabular-nums">{TOTAL_CLIENTS_STAT}</strong> {TOTAL_CLIENTS_LABEL},{" "}
              <strong className="tabular-nums">{COURSE_STUDENTS_STAT}</strong> {COURSE_STUDENTS_LABEL}, ו-
              <strong className="tabular-nums">{YEARS_EXPERIENCE_STAT}</strong> {YEARS_EXPERIENCE_LABEL} — מאז {ACTIVE_SINCE}.
            </p>
          </Reveal>
          <p className="text-center text-label font-bold text-muted-foreground mt-6">
            מספרים, לא תחושות.
          </p>
        </div>
      </section>

      {/* S8 — proof */}
      <section ref={testimonialsRef} className="py-section-md bg-background">
        <div className="container mx-auto px-6 max-w-5xl">
          <Reveal>
            <h2 className="text-heading text-foreground mb-4 text-center">
              הם היו בדיוק במקום שלכם.
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="text-lead text-muted-foreground mb-10 leading-relaxed text-center max-w-xl mx-auto">
              בוגרי הקורס, במילים שלהם.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courseTestimonials.map((t, i) => (
              <TestimonialVideoCard key={t.name} testimonial={t} index={i} />
            ))}
          </div>

          {/* Honesty guard — accompaniment outcomes are labeled as such and
              never presented as results of the self-serve course. */}
          <Reveal delay={0.12}>
            <p className="text-label text-muted-foreground text-center mt-10 mb-6">
              ומהלקוחות שליווינו יד ביד בליווי האישי:
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {premiumTestimonials.map((t, i) => (
              <TestimonialVideoCard key={t.name} testimonial={t} index={i} />
            ))}
          </div>
          <CheckoutCta label="מצטרפים לבוגרים" location="testimonials" />
        </div>
      </section>

      {/* S9 — self-selection: quiz + who it's NOT for */}
      <section ref={quizRef} className="py-section-md bg-secondary">
        <div className="container mx-auto px-6 max-w-4xl">
          <Reveal>
            <h2 className="text-heading text-foreground mb-4 text-center">
              הקורס מתאים לכם עכשיו?
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-lead text-muted-foreground mb-8 leading-relaxed text-center max-w-2xl mx-auto">
              ארבע שאלות, חצי דקה. בסוף תקבלו תשובה כנה — גם אם היא ״עוד מוקדם לכם״.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div data-quiz-root>
              <FitQuiz />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="max-w-2xl mx-auto mt-10 rounded-2xl border border-dashed border-border bg-background p-6 text-center">
              <p className="text-label text-muted-foreground leading-relaxed">
                <span className="font-bold text-foreground">למי זה לא מתאים:</span>{" "}
                אם אתם לא מתכננים לקנות בשנתיים הקרובות — תעקבו אחרינו בינתיים,
                זה מספיק. ואם אתם מעדיפים שמישהו יעשה את הדרך בשבילכם —{" "}
                <Link
                  to="/premium"
                  className="font-bold text-primary underline-offset-4 hover:underline inline-flex items-center gap-1"
                >
                  בשביל זה בדיוק יש את ליווי הפרימיום שלנו
                  <ArrowLeft size={12} />
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* S10 — the price: choreographed reveal */}
      <section id="pricing" ref={priceRef} className="py-section-md bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <PriceContext />
          <Reveal delay={0.1}>
            <PricingCard />
          </Reveal>
        </div>
      </section>

      {/* S11 — safety strip */}
      <section className="py-section-md bg-secondary">
        <div className="container mx-auto px-6">
          <AssuranceBlock />
        </div>
      </section>

      {/* S12 — FAQ */}
      <section className="py-section-md bg-background">
        <div className="container mx-auto px-6 max-w-3xl">
          <Reveal>
            <h2 className="text-heading text-foreground mb-10 text-center">
              שאלות נפוצות
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion
              type="single"
              collapsible
              className="space-y-3"
              onValueChange={(value) => {
                if (!value) return;
                const idx = Number(value.replace("faq-", ""));
                const item = faqData.course[idx];
                if (item) gaFaqOpen(item.question);
              }}
            >
              {faqData.course.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="border border-border rounded-xl px-5 bg-card"
                >
                  <AccordionTrigger className="text-body font-bold text-foreground hover:no-underline hover:text-accent">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-body text-muted-foreground leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* The other two doors: the focused course, and accompaniment */}
      <section className="bg-background py-section-md">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2 md:px-6">
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-3xl bg-secondary p-8 md:p-10">
              <h3 className="text-title text-foreground">{pinuiCourse.name}</h3>
              <p className="mt-3 text-body text-muted-foreground">
                שוקלים דירה להשקעה במתחם פינוי בינוי? קורס ממוקד: {pinuiCourse.chapters.length} פרקים,{" "}
                {pinuiCourse.lessonCount} שיעורים.
              </p>
              <Link to={pinuiCourse.path} className="btn-link mt-6 lg:mt-auto lg:pt-6">
                לקורס פינוי בינוי
                <ArrowLeft size={16} aria-hidden />
              </Link>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <article className="flex h-full flex-col rounded-3xl bg-secondary p-8 md:p-10">
              <h3 className="text-title text-foreground">ליווי משקיעים</h3>
              <p className="mt-3 text-body text-muted-foreground">
                מעדיפים מישהו שיעבור איתכם את העסקה? אנליסט נדל״ן אחד, 1:1, מהאסטרטגיה ועד החתימה.
              </p>
              <Link to="/premium" className="btn-link mt-6 lg:mt-auto lg:pt-6">
                לליווי משקיעים
                <ArrowLeft size={16} aria-hidden />
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      {/* S13 — the keys */}
      <div ref={closeRef}>
        <FinalClose />
      </div>

      {/* Safety net — after the close, never before it. A visitor who is
          not buying today leaves a lead for the free webinar instead of
          leaving nothing. */}
      <section className="py-section-sm bg-secondary">
        <div className="container mx-auto px-6 max-w-4xl">
          <WebinarCapture
            source="course-not-today"
            title="לא היום? נתחיל מהוובינר החינמי."
          />
        </div>
      </section>
      <CoursePriceBar />
    </>
  );
};

export default CoursePage;
