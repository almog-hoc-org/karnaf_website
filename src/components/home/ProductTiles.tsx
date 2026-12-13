import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { Reveal } from "@/components/v2/Reveal";
import { CTA_LABEL, LEAD_FORM_ID } from "@/components/premium/LeadForm";
import { COURSE_SHORT_NAME } from "@/lib/constants";
import { fullCourse, pinuiCourse } from "@/data/courses";

const accompaniment = [
  "אסטרטגיה אישית: מה מחפשים, איפה ועד איזה מחיר",
  "איתור וניתוח עסקאות מול עסקאות אמת",
  "בדיקת נאותות לכל תנאי העסקה",
  "משא ומתן לצדכם, עם הנתונים ביד",
  "ליווי עד החתימה על החוזה",
];

const courses = [
  { ...fullCourse, line: `הקורס המלא: ${fullCourse.chapters} פרקים, מהתקציב ועד החתימה` },
  { ...pinuiCourse, line: `${pinuiCourse.chapters.length} פרקים, ${pinuiCourse.lessonCount} שיעורים על ניתוח עסקת פינוי בינוי` },
];

/**
 * The two things we sell, and nothing else: accompaniment first and larger,
 * the courses second. The course tile never promises personal support.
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
            לומדים לבד, בקצב שלכם, עם גישה מיידית.
          </p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {courses.map((c) => (
              <li key={c.path}>
                <Link to={c.path} className="group flex items-center justify-between gap-4 py-5">
                  <span>
                    <span className="block text-title font-semibold text-foreground">{c.name}</span>
                    <span className="mt-1 block text-label text-muted-foreground">{c.line}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-bold tabular-nums text-foreground">
                    <bdi dir="ltr">₪{c.price.toLocaleString("he-IL")}</bdi>
                    <ArrowLeft size={16} aria-hidden className="text-accent transition-transform group-hover:-translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </div>
  </section>
);

export default ProductTiles;
