import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/v2/Reveal";
import { COURSE_PRICE_LABEL, offerLineFor } from "./articleUtils";
import type { Article } from "@/data/blog/types";
import { COURSE_ACCESS_LABEL } from "@/lib/constants";
import { ACCESS_MONTHS, pinuiCourse } from "@/data/courses";

/**
 * One commercial offer per article, declared by the article itself
 * (`article.offer`): buying, financing and checking a home point at the
 * full course; the urban-renewal article at the pinui-binui course;
 * investment / accompaniment topics at the 1:1 track. The link text names
 * the product in the words people search for it. The mid-article card and the end banner both read the same field,
 * so an article never sends its reader to two different products.
 *
 * Course copy stays inside what the course is: a self-paced digital
 * program. No personal support, analyst, calculators or community — those
 * belong to /premium only (CLAUDE.md → Commerce).
 */

type OfferKind = Article["offer"];

const PINUI_PRICE_LABEL = `₪${pinuiCourse.price.toLocaleString("he-IL")}`;

const OFFER: Record<
  OfferKind,
  { to: string; label: string; inlineCta: string; note: string; title: string; bannerCta: string; price?: string; access?: string }
> = {
  course: {
    to: "/course",
    label: "קורס רכישת דירה",
    inlineCta: `לקורס רכישת דירה · ${COURSE_PRICE_LABEL}`,
    note: `גישה מיידית · ${COURSE_ACCESS_LABEL}`,
    title: "רוצים ללמוד לעשות את זה נכון?",
    bannerCta: "לקורס רכישת דירה",
    price: COURSE_PRICE_LABEL,
    access: COURSE_ACCESS_LABEL,
  },
  pinui: {
    to: pinuiCourse.path,
    label: "קורס פינוי בינוי",
    inlineCta: `לקורס פינוי בינוי · ${PINUI_PRICE_LABEL}`,
    note: `גישה מיידית · ${ACCESS_MONTHS} חודשים`,
    title: "רוצים לדעת לנתח עסקת פינוי בינוי?",
    bannerCta: "לקורס פינוי בינוי",
    price: PINUI_PRICE_LABEL,
    access: `${ACCESS_MONTHS} חודשים`,
  },
  premium: {
    to: "/premium#lead-form",
    label: "ליווי משקיעים",
    inlineCta: "ליווי משקיעים: לשיחת היכרות",
    note: "ללא עלות וללא התחייבות · חוזרים תוך 24 שעות",
    title: "מעדיפים שמישהו יעבור את הדרך איתכם?",
    bannerCta: "לשיחת היכרות על ליווי משקיעים",
  },
};

/** Compact card set between the article's second and third sections. */
export const ArticleInlineOffer = ({ article }: { article: Pick<Article, "offer" | "offerLine"> }) => {
  const o = OFFER[article.offer];
  return (
    <aside aria-label={o.label} className="my-12 rounded-3xl bg-secondary p-6 md:p-8">
      <p className="mb-2 text-label font-semibold text-muted-foreground">{o.label}</p>
      <p className="text-lead font-semibold text-foreground">{offerLineFor(article)}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
        <Link to={o.to} className="btn-link group">
          {o.inlineCta}
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" aria-hidden />
        </Link>
        <span className="text-label text-muted-foreground">{o.note}</span>
      </div>
    </aside>
  );
};

interface OfferBannerProps {
  offer: OfferKind;
  line: string;
  /** Overrides the default headline for the product. */
  title?: string;
  headingLevel?: "h2" | "h3";
}

/** Dark closing banner — one destination. Used at the end of an article and on the blog index. */
export const OfferBanner = ({ offer, line, title, headingLevel = "h2" }: OfferBannerProps) => {
  const o = OFFER[offer];
  const Heading = headingLevel;
  return (
    <Reveal blur={0}>
      <div className="rounded-3xl bg-[hsl(var(--ink))] p-8 text-[hsl(var(--ink-foreground))] md:p-12">
        <div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
          <div className="max-w-2xl">
            <p className="mb-3 text-label font-semibold text-white/70">{o.label}</p>
            <Heading className="mb-4 text-heading">{title ?? o.title}</Heading>
            <p className="text-lead text-white/75">{line}</p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            {o.price && (
              <p className="text-label text-white/70">
                <span className="text-title font-bold tabular-nums text-white">{o.price}</span> · גישה מיידית ל-{o.access}
              </p>
            )}
            <Link to={o.to} className="btn-primary group whitespace-nowrap">
              {o.bannerCta}
              <ArrowLeft size={17} className="transition-transform group-hover:-translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

/** The end-of-article banner — the article's one offer, with its own line. */
export const ArticleEndBanner = ({ article }: { article: Pick<Article, "offer" | "offerLine"> }) => (
  <OfferBanner offer={article.offer} line={offerLineFor(article)} />
);
