import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/v2/Reveal";
import HeroCostCheck from "@/components/home/HeroCostCheck";

/** A working number instead of a claim: the live cost check, and the door to the other calculators. */
const CostCheckSection = () => (
  <section className="bg-background py-section-md">
    <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:px-6 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <h2 className="text-heading text-balance text-foreground">כמה באמת עולה הדירה?</h2>
        <p className="mt-5 max-w-[46ch] text-lead text-muted-foreground">
          המחיר במודעה הוא רק ההתחלה. הקלידו מחיר וראו כמה מס רכישה, כמה עלויות נלוות וכמה הון עצמי תצטרכו, לפי
          כללי 2026.
        </p>
        <Link to="/tools" className="btn-link mt-6">
          לכל המחשבונים
          <ArrowLeft size={16} aria-hidden />
        </Link>
      </Reveal>
      <Reveal delay={0.08}>
        <HeroCostCheck />
      </Reveal>
    </div>
  </section>
);

export default CostCheckSection;
