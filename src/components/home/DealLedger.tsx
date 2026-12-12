import { Reveal } from "@/components/v2/Reveal";
import { deals, type Deal } from "@/data/deals";
import { COURSE_SHORT_NAME } from "@/lib/constants";
import { formatILS, formatPercent } from "@/lib/format";

const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];

/** "2026-03" → "מרץ 2026". */
const monthLabel = (signed: string) => {
  const [year, month] = signed.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
};

const trackLabel = (track: Deal["track"]) => (track === "premium" ? "ליווי אישי 1:1" : `בוגרי ${COURSE_SHORT_NAME}`);

const Money = ({ n }: { n: number }) => (
  <bdi dir="ltr" className="tabular-nums">
    {formatILS(n)}
  </bdi>
);

/**
 * Deals as a ledger: asked, paid, the gap. It shows only what's in
 * data/deals.ts and renders nothing at all while that list is empty —
 * no placeholder rows, no sample deal.
 */
const DealLedger = ({ className = "" }: { className?: string }) => {
  if (deals.length === 0) return null;
  const rows = [...deals].sort((a, b) => b.signed.localeCompare(a.signed));

  return (
    <section className={`py-section-md bg-background ${className}`}>
      <div className="container mx-auto px-5 md:px-6 max-w-5xl">
        <Reveal>
          <h2 className="text-heading text-foreground mb-3">עסקאות שנחתמו</h2>
          <p className="text-lead text-muted-foreground leading-relaxed max-w-2xl mb-8">
            המחיר שביקשו והמחיר שנחתם, מתוך החוזים. מתפרסם באישור הרוכשים, בלי פרטים מזהים.
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="overflow-x-auto rounded-3xl border border-border bg-card" tabIndex={0} role="region" aria-label="עסקאות שנחתמו">
            <table className="w-full min-w-[36rem] text-right">
              <thead>
                <tr className="border-b border-border text-label text-muted-foreground">
                  <th scope="col" className="px-5 py-4 font-semibold">הדירה</th>
                  <th scope="col" className="px-5 py-4 font-semibold">מחיר מבוקש</th>
                  <th scope="col" className="px-5 py-4 font-semibold">מחיר בחוזה</th>
                  <th scope="col" className="px-5 py-4 font-semibold">ההפרש</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((d) => {
                  const gap = d.asking - d.paid;
                  return (
                    <tr key={`${d.city}-${d.signed}-${d.paid}`}>
                      <th scope="row" className="px-5 py-4 font-normal min-w-[12rem]">
                        <span className="block font-bold text-foreground whitespace-nowrap">
                          {d.rooms} חדרים, {d.city}
                        </span>
                        <span className="text-label text-muted-foreground">
                          {monthLabel(d.signed)} · {trackLabel(d.track)}
                        </span>
                      </th>
                      <td className="px-5 py-4 text-muted-foreground">
                        <Money n={d.asking} />
                      </td>
                      <td className="px-5 py-4 font-bold text-foreground">
                        <Money n={d.paid} />
                      </td>
                      <td className="px-5 py-4 font-bold text-foreground whitespace-nowrap">
                        {gap > 0 ? (
                          <>
                            <Money n={gap} />{" "}
                            <span className="text-label font-semibold text-muted-foreground">
                              (<bdi dir="ltr">{formatPercent((gap / d.asking) * 100, 1)}</bdi>)
                            </span>
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default DealLedger;
