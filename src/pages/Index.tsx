import Hero from "@/components/Hero";
import TopicMarquee from "@/components/home/TopicMarquee";
import Manifesto from "@/components/home/Manifesto";
import DealStory from "@/components/home/DealStory";
import ProofSection from "@/components/home/ProofSection";
import { PathChooser } from "@/components/home/PathChooser";
import About from "@/components/About";
import BigCTA from "@/components/BigCTA";
import DealLedger from "@/components/home/DealLedger";
import Footer from "@/components/Footer";
import SEOHead, { organizationSchema, websiteSchema } from "@/components/SEOHead";

/**
 * Homepage — a course-first decision page, told as a scroll story:
 * the promise (Hero: don't overpay; the course window flattens as you
 * scroll) → the syllabus drifting past (TopicMarquee) → the thesis, lit
 * word by word (Manifesto) → the thesis played out on one apartment
 * (DealStory: a pinned stage where the scroll drives the deal — asking
 * price, market check, three numbers, signature) → the choice
 * (PathChooser: digital course or premium 1:1) → proof, dealt as a stack
 * (ProofSection) → people (About) → ask (BigCTA opens up + form).
 * Scroll primitives live in components/v2/scroll (docs/SCROLL-MOTION.md).
 */
const Index = () => {
  return (
    <>
      <SEOHead
        title="קרנף נדל״ן | קורס נדל״ן דיגיטלי וליווי משקיעים 1:1"
        description="שני מסלולים לדירה הבאה שלכם: קורס דיגיטלי לרכישת דירה חכמה, מהתקציב ועד החתימה (גישה מיידית) — או ליווי משקיעים פרימיום 1:1 עד חתימה על נכס. מבוסס נתונים, לא תחושות."
        path="/"
        keywords="רכישת דירה ראשונה, קורס נדל״ן, קורס נדל״ן דיגיטלי, השקעות נדל״ן, ליווי משקיעים, ליווי רוכשי דירות, ניתוח עסקאות, קרנף נדל״ן, קניית דירה, משכנתא"
        jsonLd={[organizationSchema, websiteSchema]}
      />
      <div id="top" className="relative">
        <Hero />
        <TopicMarquee />
        <Manifesto />
        <DealStory />
        <PathChooser />
        <ProofSection />
        <DealLedger />
        <About />
        <BigCTA />
        <Footer />
      </div>
    </>
  );
};

export default Index;
