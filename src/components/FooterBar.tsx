import { Link } from "react-router-dom";
import { WEBINAR_URL } from "@/lib/constants";

const FooterBar = () => (
  <footer className="bg-secondary pt-10 pb-24 md:pb-20">
    <div className="mx-auto max-w-6xl px-5 md:px-6">
      <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:justify-between">
        <Link
          to="/"
          className="inline-flex items-center font-bold text-foreground text-lead whitespace-nowrap hover:opacity-80 transition-opacity min-h-[44px] px-2 -mx-2"
        >
          קרנף נדל״ן
        </Link>
        <nav className="flex items-center gap-x-1 text-label text-muted-foreground flex-wrap justify-center md:justify-end">
          <Link
            to="/course"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
          >
            המדריך המעשי לרכישת דירה
          </Link>
          <a
            href={WEBINAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
          >
            וובינר חינם
          </a>
          <Link
            to="/about"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
          >
            אודות
          </Link>
          <Link
            to="/testimonials"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
          >
            סיפורי הצלחה
          </Link>
          <Link
            to="/premium"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
          >
            ליווי משקיעים
          </Link>
          <Link
            to="/mortgage"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
          >
            קרנף משכנתא
          </Link>
          <Link
            to="/tools"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
          >
            מחשבונים
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
          >
            צור קשר
          </Link>
          <Link
            to="/privacy"
            className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
          >
            פרטיות
          </Link>
        </nav>
      </div>
      <div className="mt-6 border-t border-border pt-6 text-center text-label text-muted-foreground md:text-start">
          © {new Date().getFullYear()} קרנף נדל"ן. כל הזכויות שמורות.
      </div>
    </div>
  </footer>
);

export default FooterBar;
