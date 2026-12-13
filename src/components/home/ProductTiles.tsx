import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { Reveal } from "@/components/v2/Reveal";
import { CTA_LABEL, LEAD_FORM_ID } from "@/components/premium/LeadForm";
import { COURSE_NAME, COURSE_PRICE, COURSE_SHORT_NAME } from "@/lib/constants";
import { CHAPTERS_LABEL } from "@/data/courseStats";

const accompaniment = [
  "אסטרטגיה אישית: מה מחפשים, איפה ועד איזה מחיר",
  "איתור וניתוח עסקאות מול עסקאות אמת",
  "בדיקת נאותות לכל תנאי העסקה",
  "משא ומתן לצדכם, עם הנתונים ביד",
  "ליווי עד החתימה על החוזה",
];

/**
 * The two things we sell, and nothing else: accompaniment first and larger,
 * the course second. The course tile never promises personal support.
 */
const ProductTiles = () => (
  <section className="bg-background pb-section-md">
    <div className="mx-auto grid max-w-6xl gap-6 px-5 md:px-6 lg:grid-cols-5">
      <Reveal className="lg:col-span-3">
        <article className="surface-dark flex h-full flex-col rounded-3xl bg-[hsl(var(--ink))] p-8 text-white md:p-12">
          <h2 className="text-heading">ליווי משקיעים</h2>
          <p className="mt-4 max-w-[46ch] text-lead text-white/75">
            אנליסט נדל״ן אחד שעובד רק בשבילכם, לאורך עסקה אמיתית. בלי עמלות מיזמים ובלי אינטרס בעסקה מסוימת.
          </p>
          <ul className="mt-8 space-y-3">
            {accompaniment.map((item) => (
              <li key={item} className="flex items-start gap-3 text-white/90">
                <Check size={20} aria-hidden className="mt-1 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-start gap-3 pt-2 sm:flex-row sm:items-center sm:gap-8 lg:mt-auto lg:pt-10">
            <Link to={`/premium#${LEAD_FORM_ID}`} className="btn-primary group w-full sm:w-auto">
              {CTA_LABEL}
              <ArrowLeft size={18} aria-hidden className="transition-transform group-hover:-translate-x-1" />
            </Link>
            <Link to="/premium" className="btn-link">
              איך הליווי עובד
              <ArrowLeft size={16} aria-hidden />
            </Link>
          </div>
        </article>
      </Reveal>

      <Reveal delay={0.08} className="lg:col-span-2">
        <article className="flex h-full flex-col rounded-3xl bg-secondary p-8 md:p-12">
          <h2 className="text-heading text-foreground">{COURSE_SHORT_NAME}</h2>
          <p className="mt-4 text-lead text-muted-foreground">
            {COURSE_NAME}: {CHAPTERS_LABEL}, מהתקציב ועד החתימה. לומדים לבד, בקצב שלכם, עם גישה מיידית.
          </p>
          <p className="mt-8 text-title font-bold tabular-nums text-foreground">
            <bdi dir="ltr">₪{COURSE_PRICE.toLocaleString("he-IL")}</bdi>
            <span className="ms-2 text-label font-normal text-muted-foreground">תשלום אחד</span>
          </p>
          <div className="mt-10 lg:mt-auto lg:pt-10">
            <Link to="/course" className="btn-link">
              לפרטי הקורס
              <ArrowLeft size={16} aria-hidden />
            </Link>
          </div>
        </article>
      </Reveal>
    </div>
  </section>
);

export default ProductTiles;
