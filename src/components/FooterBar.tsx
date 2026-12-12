import { Link } from "react-router-dom";
import { WEBINAR_URL } from "@/lib/constants";

const FooterBar = () => (
  <footer className="bg-secondary pt-10 pb-24 md:pb-20">
    <div className="mx-auto max-w-6xl px-5 md:px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center font-bold text-foreground text-lead hover:opacity-80 transition-opacity min-h-[44px] px-2 -mx-2"
        >
          קרנף נדל״ן
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2 text-label text-muted-foreground flex-wrap justify-center">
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
        <div className="text-label text-muted-foreground">
          © {new Date().getFullYear()} קרנף נדל"ן. כל הזכויות שמורות.
        </div>
      </div>
    </div>
  </footer>
);

export default FooterBar;
