import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { CTA_LABEL, LEAD_FORM_ID } from "@/components/premium/LeadForm";
import { COURSE_SHORT_NAME } from "@/lib/constants";
import {
  TOTAL_CLIENTS_STAT,
  TOTAL_CLIENTS_LABEL,
  YEARS_EXPERIENCE_STAT,
  YEARS_EXPERIENCE_LABEL,
  COMMUNITY_SIZE_STAT,
  COMMUNITY_SIZE_LABEL,
} from "@/data/companyStats";

const stats = [
  { value: TOTAL_CLIENTS_STAT, label: TOTAL_CLIENTS_LABEL },
  { value: YEARS_EXPERIENCE_STAT, label: YEARS_EXPERIENCE_LABEL },
  { value: COMMUNITY_SIZE_STAT, label: COMMUNITY_SIZE_LABEL },
];

/**
 * The front door: one statement, the two things we do, one action. Centred
 * type on white, then the three proof numbers. Every block enters with the
 * CSS `.rise-in` slide (no fade), so the pre-rendered HTML paints before
 * hydration.
 */
const HomeHero = () => (
  <section className="bg-background pt-32 pb-section-sm text-center md:pt-44">
    <div className="mx-auto max-w-6xl px-5 md:px-6">
      <h1 className="rise-in text-display text-balance text-foreground">
        <span className="block">נדל״ן קונים לפי מספרים.</span>
        <span className="block text-accent">לא לפי תחושות.</span>
      </h1>
      <p
        className="rise-in mx-auto mt-7 max-w-[52ch] text-lead text-muted-foreground"
        style={{ ["--d" as string]: "0.1s" }}
      >
        ליווי משקיעים אישי, מהעסקה הראשונה ועד החתימה. וקורסים דיגיטליים שמלמדים לבדוק כל מספר בעצמכם לפני
        שקונים דירה.
      </p>
      <div
        className="rise-in mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8"
        style={{ ["--d" as string]: "0.18s" }}
      >
        <Link to={`/premium#${LEAD_FORM_ID}`} className="btn-primary group w-full sm:w-auto">
          {CTA_LABEL}
          <ArrowLeft size={18} aria-hidden className="transition-transform group-hover:-translate-x-1" />
        </Link>
        <Link to="/course" className="btn-link">
          {COURSE_SHORT_NAME}
          <ArrowLeft size={16} aria-hidden />
        </Link>
      </div>

      <dl
        className="rise-in mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4 border-t border-border pt-10 md:mt-24"
        style={{ ["--d" as string]: "0.26s" }}
      >
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-1">
            <dt className="text-label text-muted-foreground">{s.label}</dt>
            <dd className="text-heading tabular-nums text-foreground">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default HomeHero;
