import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import PageHero from "@/layouts/PageHero";
import { Reveal } from "@/components/v2/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ACCESS_MONTHS, fullCourse, pinuiCourse } from "@/data/courses";
import { buildCheckoutUrl } from "@/lib/checkout";
import { gaBeginCheckout } from "@/lib/analytics";
import { trackInitiateCheckout } from "@/lib/pixel";
import SEOHead, { organizationSchema, pinuiCourseSchema, breadcrumbSchema } from "@/components/SEOHead";

/**
 * /course/pinui-binui — the pinui-binui course. Everything stated here is
 * the course's own description and lesson list on Schooler (data/courses.ts):
 * what you learn, who it is for, the syllabus, the price. Self-serve, like
 * the full course: no personal support is promised.
 */
const c = pinuiCourse;
const priceLabel = `₪${c.price.toLocaleString("he-IL")}`;
const product = { id: c.slug, name: c.name, value: c.price };

const BuyButton = ({ href, location }: { href: string; location: "hero" | "pricing_card" }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="btn-primary group w-full sm:w-auto"
    onClick={() => {
      trackInitiateCheckout(`pinui_${location}`, product);
      gaBeginCheckout(location, product);
    }}
  >
    לרכישת הקורס · <bdi dir="ltr">{priceLabel}</bdi>
    <ArrowLeft size={18} aria-hidden className="transition-transform group-hover:-translate-x-1" />
    <span className="sr-only">(נפתח בחלון חדש)</span>
  </a>
);

const PinuiBinuiPage = () => {
  // SSG renders the plain checkout URL; the enriched one (utm/click ids)
  // replaces it after hydration.
  const [checkoutHref, setCheckoutHref] = useState(c.checkoutUrl);
  useEffect(() => {
    setCheckoutHref(buildCheckoutUrl(c.checkoutUrl, c.price));
  }, []);

  return (
    <>
      <SEOHead
        title="קורס פינוי בינוי | המדריך לעסקת פינוי בינוי | קרנף נדל״ן"
        description={`קורס דיגיטלי שמלמד לנתח עסקת פינוי בינוי: ${c.chapters.length} פרקים, ${c.lessonCount} שיעורים, מהמושגים ועד החוזה והכלים למחקר. ${priceLabel}, גישה מיידית.`}
        path={c.path}
        keywords="פינוי בינוי, קורס פינוי בינוי, עסקת פינוי בינוי, התחדשות עירונית, דירה להשקעה בפינוי בינוי, קרנף נדל״ן"
        jsonLd={[
          organizationSchema,
          pinuiCourseSchema,
          breadcrumbSchema([
            { name: "דף הבית", url: "/" },
            { name: "הקורס הדיגיטלי", url: "/course" },
            { name: "פינוי בינוי", url: c.path },
          ]),
        ]}
      />

      <PageHero
        title={c.name}
        subtitle="קורס דיגיטלי שמלמד לנתח עסקת פינוי בינוי עם מינימום טעויות: מה בודקים, מה שואלים, ומה כתוב בחוזה. לומדים לבד, מכל מקום ובכל זמן."
        actions={<BuyButton href={checkoutHref} location="hero" />}
        footnote={`${c.chapters.length} פרקים · ${c.lessonCount} שיעורים · גישה ל-${ACCESS_MONTHS} חודשים · תשלום מאובטח`}
      />

      {/* What you learn — the course's own five points */}
      <section className="bg-secondary py-section-md">
        <div className="mx-auto max-w-6xl px-5 md:px-6">
          <Reveal className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
            <h2 className="text-heading text-balance text-foreground">מה לומדים בקורס פינוי בינוי</h2>
            <p className="mx-auto mt-5 max-w-[60ch] text-lead text-muted-foreground">{c.audience}</p>
          </Reveal>
          <ul className="mx-auto grid max-w-4xl gap-4">
            {c.learn.map((item, i) => (
              <li key={item}>
                <Reveal delay={i * 0.05} className="flex items-start gap-4 rounded-3xl bg-card p-6 md:p-7">
                  <Check size={22} aria-hidden className="mt-0.5 shrink-0 text-accent" />
                  <span className="text-lead text-foreground">{item}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Syllabus — every lesson, by chapter */}
      <section className="bg-background py-section-md">
        <div className="mx-auto max-w-3xl px-5 md:px-6">
          <Reveal className="mb-12 text-center lg:mb-16">
            <h2 className="text-heading text-balance text-foreground">תוכן הקורס</h2>
            <p className="mt-5 text-lead text-muted-foreground">
              {c.chapters.length} פרקים, {c.lessonCount} שיעורי וידאו.
            </p>
          </Reveal>
          <Reveal>
            <Accordion type="single" collapsible defaultValue="ch-0" className="border-t border-border">
              {c.chapters.map((ch, i) => (
                <AccordionItem key={ch.title} value={`ch-${i}`} className="border-b border-border">
                  <AccordionTrigger className="min-h-[44px] py-5 text-right text-lead font-semibold text-foreground hover:no-underline">
                    <span>
                      <span className="me-3 text-label font-normal text-muted-foreground tabular-nums">פרק {i + 1}</span>
                      {ch.title}
                      <span className="ms-3 text-label font-normal text-muted-foreground">{ch.lessons.length} שיעורים</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <ol className="space-y-2.5 text-body text-muted-foreground">
                      {ch.lessons.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ol>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Price */}
      <section id="pricing" className="scroll-mt-20 bg-secondary py-section-md">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-6">
          <Reveal>
            <h2 className="text-heading text-balance text-foreground">{c.name}</h2>
            <p className="mt-6 text-display tabular-nums text-foreground">
              <bdi dir="ltr">{priceLabel}</bdi>
            </p>
            <p className="mt-3 text-lead text-muted-foreground">
              תשלום אחד. גישה מלאה לכל השיעורים ל-{ACCESS_MONTHS} חודשים, מיד אחרי התשלום המאובטח.
            </p>
            <div className="mt-9 flex justify-center">
              <BuyButton href={checkoutHref} location="pricing_card" />
            </div>
            <p className="mt-6 text-label text-muted-foreground">
              הקורס הוא מסלול עצמאי: לומדים לבד, בקצב שלכם.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The other two doors */}
      <section className="bg-background py-section-md">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2 md:px-6">
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-3xl bg-secondary p-8 md:p-10">
              <h3 className="text-title text-foreground">{fullCourse.name}</h3>
              <p className="mt-3 text-body text-muted-foreground">
                הקורס המלא לרכישת דירה: {fullCourse.chapters} פרקים, מהתקציב ועד החתימה, כולל דירות חדשות, יד שנייה
                ופינוי בינוי.
              </p>
              <Link to={fullCourse.path} className="btn-link mt-6 lg:mt-auto lg:pt-6">
                לקורס המלא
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
    </>
  );
};

export default PinuiBinuiPage;
