import { Link } from "react-router-dom";

const links = [
  { to: "/premium", label: "ליווי משקיעים" },
  { to: "/course", label: "המדריך המעשי לרכישת דירה" },
  { to: "/course/pinui-binui", label: "קורס פינוי בינוי" },
  { to: "/tools", label: "מחשבונים" },
  { to: "/blog", label: "בלוג" },
  { to: "/testimonials", label: "סיפורי לקוחות" },
  { to: "/about", label: "מי אנחנו" },
  { to: "/contact", label: "צור קשר" },
  { to: "/privacy", label: "פרטיות" },
];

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
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="inline-flex items-center min-h-[44px] px-3 hover:text-foreground transition-colors rounded-md"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-6 border-t border-border pt-6 text-center text-label text-muted-foreground md:text-start">
          © {new Date().getFullYear()} קרנף נדל"ן. כל הזכויות שמורות.
      </div>
    </div>
  </footer>
);

export default FooterBar;
