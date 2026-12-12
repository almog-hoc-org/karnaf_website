import { useId, useMemo, useState } from "react";
import { ChipGroup as Chips } from "@/components/tools/ChipGroup";
import { spitzerPayment as spitzer } from "@/lib/calc/mortgage";
import { formatILS as ils } from "@/lib/format";
import { PRIME_RATE } from "@/data/finance/rules2026";

/* Reference rate: today's prime, from the dated rules file — an anchor for
   the illustration, not an offer and not a forecast. The point of the
   widget is the GAP between two rates on the same loan, which is what a
   bank tender and a negotiated mix move. */
const BASE_RATE = PRIME_RATE.value;
const BASE_RATE_AS_OF = PRIME_RATE.asOf.split("-").reverse().join(".");
const TERMS = [15, 20, 25, 30] as const;
const GAPS = [0.25, 0.5, 0.75, 1] as const;

/**
 * "Half a percent sounds small" — one loan, two rates, the difference in
 * shekels per month and over the life of the loan. Pure arithmetic on a
 * labeled illustrative rate: no claims about what anyone will get.
 */
const RateGapCalculator = () => {
  const amountId = useId();
  const [amount, setAmount] = useState(1_000_000);
  const [years, setYears] = useState<number>(25);
  const [gap, setGap] = useState<number>(0.5);

  const r = useMemo(() => {
    const low = spitzer(amount, BASE_RATE, years);
    const high = spitzer(amount, BASE_RATE + gap, years);
    return { low, high, monthly: high - low, total: (high - low) * years * 12 };
  }, [amount, years, gap]);

  return (
    <div className="bg-card rounded-3xl border border-border shadow-depth-3 p-6 md:p-9">
      <div className="flex items-start justify-between gap-4 mb-7">
        <h3 className="text-title font-bold text-foreground leading-snug">
          אותה משכנתא, שתי ריביות
        </h3>
        <span className="shrink-0 text-label font-semibold border border-dashed border-primary/30 text-muted-foreground rounded-full px-3 py-1">
          דוגמה להמחשה
        </span>
      </div>

      <div className="space-y-7">
        <div>
          <div className="flex items-baseline justify-between gap-3 mb-1">
            <label htmlFor={amountId} className="text-label font-semibold text-foreground">
              סכום המשכנתא
            </label>
            <span dir="ltr" className="font-bold text-lead text-foreground tabular-nums">
              {ils(amount)}
            </span>
          </div>
          {/* Native range: labelled, keyboard- and screen-reader-ready out of
              the box; 44px tall for touch. RTL: the minimum sits on the right. */}
          <input
            id={amountId}
            type="range"
            dir="rtl"
            min={400_000}
            max={2_500_000}
            step={50_000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            aria-valuetext={ils(amount)}
            className="block w-full h-11 cursor-pointer accent-[hsl(var(--primary))]"
          />
          <div className="flex justify-between text-label text-muted-foreground tabular-nums -mt-1">
            <span dir="ltr">₪400K</span>
            <span dir="ltr">₪2.5M</span>
          </div>
        </div>

        <Chips<number>
          label="תקופה"
          options={TERMS}
          value={years}
          onChange={setYears}
          format={(v) => `${v} שנה`}
        />
        <Chips<number>
          label="פער הריבית בין שתי ההצעות"
          options={GAPS}
          value={gap}
          onChange={setGap}
          format={(v) => `${v}%`}
        />
      </div>

      <p className="mt-8 mb-2.5 text-label font-semibold text-foreground">החזר חודשי</p>
      <div className="grid grid-cols-2 gap-3 text-label">
        <div className="rounded-2xl bg-secondary/60 p-4">
          <p className="text-muted-foreground mb-1">
            ריבית <span dir="ltr">{BASE_RATE}%</span>
          </p>
          <p dir="ltr" className="font-bold text-foreground text-lead tabular-nums text-right">
            {ils(r.low)}
          </p>
        </div>
        <div className="rounded-2xl bg-secondary/60 p-4">
          <p className="text-muted-foreground mb-1">
            ריבית <span dir="ltr">{BASE_RATE + gap}%</span>
          </p>
          <p dir="ltr" className="font-bold text-foreground text-lead tabular-nums text-right">
            {ils(r.high)}
          </p>
        </div>
      </div>

      <div
        className="mt-3 rounded-2xl bg-[hsl(var(--ink))] text-white p-5 md:p-6"
        aria-live="polite"
        aria-atomic="true"
      >
        <p className="text-label" style={{ color: "hsl(0 0% 100% / 0.72)" }}>
          ההפרש לאורך {years} שנה
        </p>
        <p dir="ltr" className="text-accent font-bold text-display tabular-nums leading-tight text-right">
          {ils(r.total)}
        </p>
        <p className="text-label mt-1" style={{ color: "hsl(0 0% 100% / 0.72)" }}>
          כ-<span dir="ltr" className="tabular-nums font-bold text-white">{ils(r.monthly)}</span> בכל חודש
        </p>
      </div>

      <p className="mt-5 text-label text-muted-foreground leading-relaxed">
        חישוב שפיצר בריבית קבועה לכל התקופה, בלי הצמדה למדד ובלי עמלות. ריבית
        הבסיס (<span dir="ltr">{BASE_RATE}%</span>) היא ריבית הפריים נכון ל-{BASE_RATE_AS_OF},
        כנקודת ייחוס להמחשה בלבד — לא הצעה ולא תחזית. משכנתא אמיתית בנויה מכמה
        מסלולים, וכל מסלול מתנהג אחרת.
      </p>
    </div>
  );
};

export default RateGapCalculator;
