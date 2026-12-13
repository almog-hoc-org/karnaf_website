import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/v2/Reveal";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { COURSE_SHORT_NAME } from "@/lib/constants";

/**
 * Home proof: clients' own words, with the outcome each one names.
 * Accompaniment stories lead (it is the product the home page leads with);
 * every card carries its track, so a result of the 1:1 accompaniment is
 * never read as a result of the self-serve course.
 */
const featured = testimonials
  .filter((t) => t.metric)
  .sort((a, b) => (a.service === "premium" ? -1 : 0) - (b.service === "premium" ? -1 : 0))
  .slice(0, 3);

const trackLabel = (service: Testimonial["service"]) => (service === "course" ? COURSE_SHORT_NAME : "ליווי משקיעים");

const ProofSection = () => (
  <section className="bg-secondary py-section-md">
    <div className="mx-auto max-w-6xl px-5 md:px-6">
      <Reveal className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
        <h2 className="text-heading text-balance text-foreground">תוצאות של לקוחות, במילים שלהם</h2>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {featured.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08} className="h-full">
            <figure className="flex h-full flex-col rounded-3xl bg-card p-7 md:p-8">
              <p className="text-label text-muted-foreground">{trackLabel(t.service)}</p>
              <p className="mb-4 mt-2 text-title font-bold text-accent">{t.metric}</p>
              <blockquote className="flex-1 text-body text-foreground">״{t.quote}״</blockquote>
              <figcaption className="mt-6">
                <span className="block font-semibold text-foreground">{t.name}</span>
                <span className="text-label text-muted-foreground">{t.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 text-center">
        <Link to="/testimonials" className="btn-link">
          כל סיפורי הלקוחות
          <ArrowLeft size={16} aria-hidden />
        </Link>
      </Reveal>
    </div>
  </section>
);

export default ProofSection;
