import HomeHero from "@/components/home/HomeHero";
import ProductTiles from "@/components/home/ProductTiles";
import ProofSection from "@/components/home/ProofSection";
import DealStory from "@/components/home/DealStory";
import DealLedger from "@/components/home/DealLedger";
import CostCheckSection from "@/components/home/CostCheckSection";
import About from "@/components/About";
import LeadSection from "@/components/premium/LeadSection";
import SEOHead, { organizationSchema, websiteSchema } from "@/components/SEOHead";

/**
 * Home — two products and the case for them: the statement and the proof
 * numbers (HomeHero) → ליווי משקיעים and the course (ProductTiles) →
 * clients (ProofSection, DealLedger) → the method played out on one
 * apartment (DealStory, the page's one scroll effect) → a working
 * calculator (CostCheckSection) → the founders (About) → the form
 * (LeadSection, the same form as /premium).
 */
const Index = () => {
  return (
    <>
      <SEOHead
        title="קרנף נדל״ן | ליווי משקיעים וקורס דיגיטלי לרכישת דירה"
        description="קרנף נדל״ן: ליווי משקיעים אישי 1:1 עד החתימה על נכס, וקורס דיגיטלי לרכישת דירה, מהתקציב ועד החוזה. קונים נדל״ן לפי מספרים, לא לפי תחושות."
        path="/"
        keywords="קרנף נדל״ן, ליווי משקיעים, רכישת דירה, רכישת דירה ראשונה, קורס רכישת דירה, קורס נדל״ן דיגיטלי, השקעות נדל״ן, ניתוח עסקאות"
        jsonLd={[organizationSchema, websiteSchema]}
      />
      <div id="top" className="relative">
        <HomeHero />
        <ProductTiles />
        <ProofSection />
        <DealLedger />
        <DealStory />
        <CostCheckSection />
        <About />
        <LeadSection
          title="רוצים מישהו בצד שלכם בעסקה הבאה?"
          body="השאירו שם וטלפון, ומלווה משקיעים מהצוות יחזור אליכם לשיחת היכרות קצרה, ללא עלות וללא התחייבות."
        />
      </div>
    </>
  );
};

export default Index;
