import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useShellPathname } from "@/hooks/use-shell-pathname";
import { motion, useScroll, useSpring } from "framer-motion";
import { useWhatsAppLink } from "@/hooks/use-whatsapp-link";
import { setBottomBarHeight } from "@/lib/bottomBar";
import { useStickyCtaSuppressed } from "@/hooks/use-sticky-cta-suppression";

interface StickyCTAProps {
  label?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** Hide on these route prefixes (string match). Defaults: contact + blog article. */
  hideOn?: string[];
}

export const StickyCTA = ({
  label = "30 דקות · ייעוץ ראשוני · ללא התחייבות",
  ctaLabel = "בואו נדבר",
  ctaHref = "/contact",
  hideOn = ["/contact"],
}: StickyCTAProps) => {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const [visible, setVisible] = useState(false);
  const pathname = useShellPathname();
  const suppressed = useStickyCtaSuppressed();
  const hidden = suppressed || hideOn.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));
  // On /premium this opens the human line, not the bot.
  const whatsappHref = useWhatsAppLink("course");

  useEffect(() => {
    return scrollYProgress.on("change", (v) => setVisible(v > 0.3 && v < 0.95));
  }, [scrollYProgress]);

  /**
   * Publish a CSS variable while the sticky bar is visible, so floating
   * widgets (WhatsApp FAB, accessibility button) can lift themselves
   * above it instead of hiding behind it.
   */
  useEffect(() => {
    // The bar renders on md+ only, so don't reserve space for it on mobile.
    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 768px)").matches;
    const showing = visible && !hidden && isDesktop;
    setBottomBarHeight("sticky-cta", showing ? 72 : 0);
    return () => {
      setBottomBarHeight("sticky-cta", 0);
    };
  }, [visible, hidden]);

  if (hidden) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{
        y: visible ? 0 : 100,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 bottom-0 z-40 pointer-events-none hidden md:block"
      style={{ visibility: visible ? "visible" : "hidden" }}
      aria-hidden={!visible}
    >
      <div className="h-px bg-white/15">
        <motion.div
          className="h-full bg-accent origin-right"
          style={{ scaleX: smooth }}
        />
      </div>

      <div
        className="surface-dark pointer-events-auto"
        style={{
          backgroundColor: "hsl(217 50% 8% / 0.97)",
          color: "hsl(0 0% 100%)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="container mx-auto px-5 py-3 flex items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-3">
            <span
              aria-hidden
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: "hsl(var(--accent))" }}
            />
            <span className="text-label text-white/75">
              {label}
            </span>
          </div>
          <div className="md:hidden text-label font-semibold text-white/85">
            {label.split("·")[0].trim()}
          </div>
          <div className="flex items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex text-label font-semibold text-white/80 hover:text-accent transition-colors px-3 py-2"
            >
              וואטסאפ
            </a>
            <Link to={ctaHref} className="inline-block">
              <button className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold text-label md:text-body px-5 md:px-7 min-h-[44px] py-2.5 md:py-3 rounded-full hover:bg-accent-hover transition-colors active:scale-[0.98]">
                {ctaLabel}
                <span aria-hidden>←</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
