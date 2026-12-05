import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import PageHero from "@/layouts/PageHero";
import { Reveal } from "@/components/v2/Reveal";
import { OfferBanner } from "@/components/blog/ArticleOffer";
import SEOHead, { organizationSchema, breadcrumbSchema, collectionSchema } from "@/components/SEOHead";
import { TOOLS, type ToolEntry } from "@/data/tools";
import { TOOL_PREVIEWS, type ToolPreview } from "@/lib/calc/toolPreviews";
import { Range } from "@/components/tools/Range";
import { formatILS, formatPercent } from "@/lib/format";

const PATH = "/tools";
const TITLE = "מחשבונים וכלים לרוכשי דירה";
const DESCRIPTION =
  "מחשבון מס רכישה 2026, כמה עולה לקנות דירה, כמה דירה אפשר להרשות לעצמכם, מבצע 20/80, לקנות או לשכור — כלים חינמיים, עם מקור ותאריך לכל מספר.";

const percent = (n: number) => formatPercent(n, 1);

/**
 * A worked example in place of an icon: what this calculator answers, on
 * its own opening case. Numbers come from lib/calc/toolPreviews — the same
 * functions the calculator runs.
 */
const Example = ({ preview }: { preview: ToolPreview }) => (
  <p className="mb-5 rounded-2xl bg-secondary/60 px-4 py-3 text-sm leading-relaxed text-foreground/80">
    <span className="font-semibold text-muted-foreground">לדוגמה: </span>
    {preview.given.map((part, i) =>
      typeof part === "number" ? (
        <bdi key={i} dir="ltr" className="tabular-nums">
          {formatILS(part)}
        </bdi>
      ) : (
        <span key={i}> {part} </span>
      ),
    )}
    <span className="mt-1 block text-foreground">
      {preview.label}{" "}
      <strong className="text-base font-black tabular-nums">
        {preview.unit === "percent" && "כ-"}
        <Range low={preview.low} high={preview.high} format={preview.unit === "ils" ? formatILS : percent} />
      </strong>
      {preview.suffix && ` ${preview.suffix}`}
    </span>
  </p>
);

const ToolCard = ({ tool }: { tool: ToolEntry }) => {
  const preview = TOOL_PREVIEWS[tool.slug];
  const body = (
    <>
      {tool.external && <p className="text-xs font-bold text-accent mb-1.5">קרנף אנליסט</p>}
      <h2 className="text-xl md:text-2xl text-foreground leading-snug mb-2">{tool.title}</h2>
      <p className="text-[0.9375rem] text-muted-foreground leading-relaxed mb-5">{tool.description}</p>
      {preview && <Example preview={preview} />}
      <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-primary">
        {tool.external ? (
          <>
            לכלי באנליסט
            <ExternalLink size={14} aria-hidden />
            <span className="sr-only">(נפתח בחלון חדש)</span>
          </>
        ) : (
          <>
            לחישוב
            <ArrowLeft size={16} aria-hidden className="transition-transform group-hover:-translate-x-1" />
          </>
        )}
      </span>
    </>
  );
  const cls =
    "group flex h-full flex-col rounded-3xl border border-border bg-card p-6 md:p-7 shadow-depth-1 transition-colors hover:border-primary/40";
  return tool.external ? (
    <a href={tool.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <Link to={tool.href} className={cls}>
      {body}
    </Link>
  );
};

const ToolsPage = () => (
  <>
    <SEOHead
      title={`${TITLE} — חינם | קרנף נדל״ן`}
      description={DESCRIPTION}
      path={PATH}
      keywords="מחשבון מס רכישה, כמה עולה לקנות דירה, מחשבון יכולת רכישה, מחשבון 20/80, לקנות או לשכור, מחשבון משכנתא, בדיקת מחיר דירה, מחירי דירות לפי עיר, מחשבונים לרכישת דירה"
      jsonLd={[
        organizationSchema,
        collectionSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: PATH,
          items: TOOLS.map((t) => ({ name: t.title, url: t.href })),
        }),
        breadcrumbSchema([
          { name: "דף הבית", url: "/" },
          { name: "מחשבונים", url: PATH },
        ]),
      ]}
    />

    <PageHero
      containerClassName="max-w-5xl"
      tag="כלים חינמיים"
      title="המספרים לפני ההחלטה."
      subtitle="עד איזה מחיר אתם יכולים להגיע, כמה העסקה עולה מעבר למחיר, והאם המחיר שמבקשים מכם הוגן — לפני שמגישים הצעה. כל מספר עם מקור ותאריך."
    />

    <section className="pb-section-md bg-background">
      <div className="container mx-auto px-5 md:px-6 max-w-5xl">
        <ul className="grid sm:grid-cols-2 gap-5">
          {TOOLS.map((tool, i) => (
            <li key={tool.slug}>
              <Reveal delay={i * 0.04} className="h-full">
                <ToolCard tool={tool} />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted-foreground leading-relaxed">
          הכלים נותנים תמונה ראשונה ואינם ייעוץ מס, ייעוץ משכנתא או שמאות. כלי קרנף אנליסט נפתחים
          באתר analyst.karnafnadlan.com.
        </p>
      </div>
    </section>

    <section className="pb-section-lg">
      <div className="container mx-auto px-5 md:px-6 max-w-5xl">
        <OfferBanner
          offer="course"
          line="המחשבונים נותנים מספרים. בקורס לומדים מה עושים איתם: בונים תקציב, בודקים עסקה, מנהלים משא ומתן — שלב אחר שלב, בקצב שלכם."
        />
      </div>
    </section>
  </>
);

export default ToolsPage;
