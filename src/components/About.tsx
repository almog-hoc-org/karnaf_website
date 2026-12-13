import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import teamPhoto from "@/assets/team/itamar-almog-about.webp";
import { Reveal } from "@/components/v2/Reveal";
import { ACTIVE_SINCE } from "@/data/companyStats";

/** Who stands behind it — short, with the door to the full story. */
const About = () => (
  <section id="about" className="bg-background py-section-md">
    <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 md:grid-cols-[auto_1fr] md:gap-14 md:px-6">
      <Reveal className="flex justify-center md:justify-start">
        <div className="aspect-[4/5] w-56 shrink-0 overflow-hidden rounded-3xl bg-secondary md:w-72">
          <img
            src={teamPhoto}
            alt="איתמר נחליאל ואלמוג חכמה, מייסדי קרנף נדל״ן"
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="text-heading text-balance text-foreground">מי עומד מאחורי קרנף נדל״ן</h2>
        <p className="mt-5 max-w-[56ch] text-lead text-muted-foreground">
          <span className="font-semibold text-foreground">איתמר נחליאל</span> ו
          <span className="font-semibold text-foreground">אלמוג חכמה</span> משקיעים בנדל״ן מאז {ACTIVE_SINCE}, ומלווים
          רוכשי דירות ומשקיעים בשיטה אחת: בודקים כל מספר לפני שחותמים.
        </p>
        <Link to="/about" className="btn-link mt-6">
          הסיפור המלא
          <ArrowLeft size={16} aria-hidden />
        </Link>
      </Reveal>
    </div>
  </section>
);

export default About;
