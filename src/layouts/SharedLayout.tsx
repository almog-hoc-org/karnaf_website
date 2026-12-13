import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Navigation from "@/components/Navigation";
import FooterBar from "@/components/FooterBar";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import AccessibilityWidget from "@/components/AccessibilityWidget";
import { StickyCTA } from "@/components/v2/StickyCTA";
import { ScrollProgress } from "@/components/v2/scroll";
import WebinarPopup from "@/components/WebinarPopup";
import CoursePopup from "@/components/CoursePopup";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

const PageLoadingSkeleton = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
  </div>
);

const SharedLayout = () => {
  const location = useLocation();
  useScrollToTop();
  const reduceMotion = useReducedMotion();

  return (
    // data-ssr-path records the path this HTML was rendered for (see
    // useShellPathname); the client value may differ on 404.html.
    <div className="min-h-screen" data-ssr-path={location.pathname} suppressHydrationWarning>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-accent-foreground focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold">
        דלג לתוכן הראשי
      </a>
      <ScrollProgress />
      <Navigation />
      {/* initial={false}: the first page shows as pre-rendered. Animating it in
          shipped <main> at opacity:0, so nothing painted until the JS ran
          (LCP render delay ≈ 3s on mobile). Route changes still animate. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main-content"
          // Focusable so the skip link actually moves focus here.
          tabIndex={-1}
          className="outline-none"
          key={location.pathname}
          // A page that arrives from below leaves back down the same way —
          // enter and exit share one path, with mirrored easing, so the
          // return trip reads as the reverse of the arrival rather than a
          // disconnected fade.
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={
            reduceMotion
              ? { duration: 0.15 }
              : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
          }
        >
          <Suspense fallback={<PageLoadingSkeleton />}>
            <Outlet />
          </Suspense>
        </motion.main>
      </AnimatePresence>

      <FooterBar />
      <WhatsAppFAB />
      <AccessibilityWidget />
      {/* Desktop-only — on mobile the WhatsApp FAB is the single floating CTA.
          The home page leads with accompaniment and shows both products, and
          the course page carries its own price bar, so skip it there — and
          never cross-sell the ₪950 course inside a lead funnel (1:1
          accompaniment, mortgage) or on a 1:1-offer article
          (useSuppressStickyCta). */}
      <StickyCTA
        label="המדריך המעשי לרכישת דירה · קורס דיגיטלי, גישה מיידית"
        ctaLabel="לפרטים ולרכישה"
        ctaHref="/course#pricing"
        hideOn={["/", "/contact", "/course", "/premium", "/mortgage"]}
      />
      {/* Both dialogs share one slot (see lib/popupCoordinator): the webinar
          goes first, the free-lesson offer only to visitors who stick around. */}
      <WebinarPopup />
      <CoursePopup />
    </div>
  );
};

export default SharedLayout;
