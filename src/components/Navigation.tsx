import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageCircle, ChevronDown, GraduationCap, Users, Landmark, CalendarClock } from "lucide-react";
import { useShellPathname } from "@/hooks/use-shell-pathname";
import { useWhatsAppLink } from "@/hooks/use-whatsapp-link";
import { WEBINAR_URL } from "@/lib/constants";
import karnafLogo from "@/assets/mascot/karnaf-logo.png";

/* All commercial offerings live under one "השירותים שלנו" mini-menu —
   plus the free door (the webinar), which is an external landing page. */
interface ServiceItem {
  label: string;
  description: string;
  icon: typeof GraduationCap;
  to?: string;
  href?: string;
}

const serviceItems: ServiceItem[] = [
  {
    label: "המדריך המעשי לרכישת דירה",
    description: "הקורס הדיגיטלי לרכישת דירה — גישה מיידית",
    to: "/course",
    icon: GraduationCap,
  },
  {
    label: "ליווי משקיעים פרימיום",
    description: "ליווי אישי 1:1 בעסקת הרכישה שלכם",
    to: "/premium",
    icon: Users,
  },
  {
    label: "קרנף משכנתא",
    description: "ייעוץ משכנתא מבוסס נתונים",
    to: "/mortgage",
    icon: Landmark,
  },
  {
    label: "וובינר חינם",
    description: "שעה אחת: כך ניגשים נכון לרכישת דירה",
    href: WEBINAR_URL,
    icon: CalendarClock,
  },
];

const navItems = [
  { label: "דף הבית", to: "/" },
  { label: "מי אנחנו", to: "/about" },
  { label: "סיפורי הצלחה", to: "/testimonials" },
  { label: "בלוג", to: "/blog" },
  { label: "מחשבונים", to: "/tools" },
  { label: "צור קשר", to: "/contact" },
];

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();
  // What the chrome renders for — the real path, except while hydrating 404.html.
  const shellPath = useShellPathname();
  // On /premium the "בואו נדבר" button opens the human line, not the bot.
  const whatsappHref = useWhatsAppLink("general");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Get out of the way while reading down, come back on any scroll up.
  const [tucked, setTucked] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y < 480) setTucked(false);
    else if (y > prev + 6) setTucked(true);
    else if (y < prev - 6) setTucked(false);
  });
  const navHidden = tucked && !isMenuOpen && !servicesOpen;

  useEffect(() => {
    setIsMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open; Escape closes it and hands
  // focus back to the toggle.
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    if (!isMenuOpen) return () => { document.body.style.overflow = ""; };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  // Close the services dropdown on outside click / Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const scheduleCloseServices = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  const isActive = (to: string) => {
    if (to === "/") return shellPath === "/";
    return shellPath.startsWith(to);
  };
  const isServiceActive = serviceItems.some((s) => isActive(s.to));

  // Routes whose hero starts on a cinematic dark background.
  // When the user has not scrolled yet on these, the nav text is light.
  const darkHeroPrefixes = ["/mortgage", "/preview/v2"];
  const isDarkHeroPage = darkHeroPrefixes.some((p) => shellPath.startsWith(p));
  const useLightText = isDarkHeroPage && !isScrolled;

  // One quiet bar: the current page is ink, the rest a step lighter.
  const desktopLink = (active: boolean) =>
    `text-label transition-colors duration-200 py-2 ${
      useLightText
        ? active ? "text-white" : "text-white/75 hover:text-white"
        : active ? "text-foreground font-semibold" : "text-foreground/70 hover:text-foreground"
    }`;

  return (
    <>
      <nav
        onFocusCapture={() => setTucked(false)}
        className="fixed top-0 inset-x-0 z-50 transition-[transform,background-color,border-color] duration-300 ease-smooth"
        style={{
          transform: navHidden ? "translateY(-100%)" : "translateY(0)",
          backgroundColor: useLightText ? "hsl(var(--ink) / 0.3)" : "hsl(var(--background) / 0.8)",
          borderBottom: useLightText
            ? "1px solid hsl(0 0% 100% / 0.1)"
            : `1px solid hsl(var(--border) / ${isScrolled ? 0.7 : 0})`,
          backdropFilter: "blur(20px) saturate(1.8)",
          WebkitBackdropFilter: "blur(20px) saturate(1.8)",
        }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-6">
          <Link to="/" className="flex items-center gap-2" aria-label="קרנף נדל״ן — דף הבית">
            <img
              src={karnafLogo}
              alt="קרנף"
              className="w-8 h-8 object-contain"
            />
            <span className={`text-lead font-bold ${useLightText ? "text-white" : "text-foreground"}`}>
              קרנף נדל״ן
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <Link key="home" to="/" className={desktopLink(isActive("/"))}>
              דף הבית
            </Link>

            {/* השירותים שלנו — mini-menu */}
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={openServices}
              onMouseLeave={scheduleCloseServices}
            >
              <button
                type="button"
                className={`${desktopLink(isServiceActive)} inline-flex items-center gap-1`}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
              >
                השירותים שלנו
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full mt-2 w-80 rounded-2xl border border-border/60 bg-card shadow-depth-3 p-2 text-right"
                    style={{ insetInlineStart: "-1rem" }}
                    role="menu"
                  >
                    {serviceItems.map((item) => {
                      const inner = (
                        <>
                          <span className="mt-0.5 inline-flex w-9 h-9 rounded-full bg-secondary items-center justify-center text-foreground flex-shrink-0">
                            <item.icon size={17} aria-hidden />
                          </span>
                          <span>
                            <span className="block font-semibold text-foreground leading-tight">
                              {item.label}
                            </span>
                            <span className="block text-label text-muted-foreground mt-0.5">
                              {item.description}
                            </span>
                          </span>
                        </>
                      );
                      const cls = `flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-secondary ${
                        item.to && isActive(item.to) ? "bg-secondary/70" : ""
                      }`;
                      return item.href ? (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          role="menuitem"
                          className={cls}
                        >
                          {inner}
                        </a>
                      ) : (
                        <Link key={item.label} to={item.to ?? "/"} role="menuitem" className={cls}>
                          {inner}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navItems.slice(1).map((item) => (
              <Link key={item.label} to={item.to} className={desktopLink(isActive(item.to))}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <Button
                className="h-9 bg-accent hover:bg-accent-hover text-accent-foreground font-semibold gap-2 rounded-full px-5"
              >
                <MessageCircle size={15} />
                בואו נדבר
              </Button>
            </a>
          </div>

          {/* Hamburger — animated 3 lines */}
          <button
            className={`lg:hidden relative -m-3 p-3 flex items-center justify-center transition-colors ${useLightText ? "text-white" : "text-foreground"}`}
            ref={menuButtonRef}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "סגור תפריט" : "פתח תפריט"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="relative w-6 h-[18px] flex flex-col justify-between">
              <span className={`block w-full h-0.5 bg-current transition-all duration-300 origin-right ${isMenuOpen ? "rotate-[-45deg] translate-y-[1px]" : ""}`} />
              <span className={`block w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block w-full h-0.5 bg-current transition-all duration-300 origin-right ${isMenuOpen ? "rotate-[45deg] -translate-y-[1px]" : ""}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            id="mobile-menu"
            className="fixed inset-0 z-40 lg:hidden bg-background overflow-y-auto pt-24 pb-16 px-8"
          >
            <div className="flex flex-col items-start gap-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className={`block text-title font-semibold transition-colors ${
                    isActive("/") ? "text-accent" : "text-foreground hover:text-accent"
                  }`}
                >
                  דף הבית
                </Link>
              </motion.div>

              {/* Services group */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-start gap-3 py-2"
              >
                <span className="text-label text-muted-foreground">
                  השירותים שלנו
                </span>
                {serviceItems.map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className="block text-title font-semibold transition-colors text-foreground hover:text-accent"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.to ?? "/"}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block text-title font-semibold transition-colors ${
                        item.to && isActive(item.to) ? "text-accent" : "text-foreground hover:text-accent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                )}
                <span className="block w-10 h-px bg-border mt-1" aria-hidden />
              </motion.div>

              {navItems.slice(1).map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block text-title font-semibold transition-colors ${
                      isActive(item.to) ? "text-accent" : "text-foreground hover:text-accent"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="pt-4"
              >
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <Button className="h-12 bg-accent hover:bg-accent-hover text-accent-foreground font-semibold gap-2 rounded-full px-8 text-body">
                    <MessageCircle size={18} />
                    בואו נדבר
                  </Button>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
