import { CONSTRUCTION_INDEX_12M, PRIME_RATE, RENT_CHANGE_12M } from "@/data/finance/rules2026";
import { affordability } from "./affordability";
import { deferredDeal } from "./deferredPayment";
import { purchaseTax } from "./purchaseTax";
import { breakEvenGrowth, homeBuyerInput } from "./rentVsBuy";
import { maxLtvFor, transactionCosts } from "./transactionCosts";

/**
 * One worked example per calculator, for its card on /tools — computed
 * here from the same functions the calculators run, on each calculator's
 * opening case, so a card can never show a number its tool wouldn't.
 * `given` alternates text and ₪ amounts; the result is a value or a range.
 */
export interface ToolPreview {
  given: (string | number)[];
  label: string;
  low: number;
  high: number;
  unit: "ils" | "percent";
  /** Words after the value, e.g. "בשנה". */
  suffix?: string;
}

const COMMON_CASE = {
  status: "single",
  newBuild: false,
  viaAgent: true,
  withMortgage: true,
  privateAppraisal: false,
  mortgageAdvisor: false,
} as const;

const one = (n: number) => ({ low: n, high: n });

function build(): Record<string, ToolPreview> {
  const tax = purchaseTax(2_600_000, "single");
  const costs = transactionCosts({ price: 2_000_000, ...COMMON_CASE });
  const afford = affordability({
    equity: 600_000,
    monthlyIncome: 20_000,
    paymentShare: 0.3,
    maxLtv: maxLtvFor("single"),
    annualRate: PRIME_RATE.value,
    years: 30,
    costsAt: (price) => transactionCosts({ price, ...COMMON_CASE }).high,
  });
  const deal = deferredDeal({
    price: 2_000_000,
    upfrontShare: 0.2,
    years: 3,
    discountRate: 5,
    linked: false,
    indexRate: CONSTRUCTION_INDEX_12M.value,
    maxLtv: maxLtvFor("single"),
  });
  const breakEven = breakEvenGrowth(
    homeBuyerInput({
      price: 2_000_000,
      monthlyRent: 4_500,
      equity: 600_000,
      years: 10,
      mortgageRate: PRIME_RATE.value,
      rentGrowth: RENT_CHANGE_12M.value.renewals,
      investReturn: 5,
      upkeepPct: 0.5,
    }),
  );

  return {
    "purchase-tax": { given: ["דירה יחידה במחיר", 2_600_000], label: "מס רכישה", ...one(tax.total), unit: "ils" },
    "total-cost": {
      given: ["דירה יחידה במחיר", 2_000_000],
      label: "מעבר למחיר",
      low: costs.low,
      high: costs.high,
      unit: "ils",
    },
    affordability: {
      given: ["הון עצמי", 600_000, "והכנסה פנויה", 20_000],
      label: "מחיר מרבי",
      ...one(afford.maxPrice),
      unit: "ils",
    },
    "20-80": {
      given: ["מבצע 20/80 לשלוש שנים על", 2_000_000],
      label: "בכסף של היום",
      ...one(deal.presentValue),
      unit: "ils",
    },
    "rent-vs-buy": {
      given: ["דירה במחיר", 2_000_000, "מול שכירות של", 4_500],
      label: "הקנייה משתלמת מעליית מחירים של",
      ...one(breakEven),
      unit: "percent",
      suffix: "בשנה",
    },
  };
}

export const TOOL_PREVIEWS = build();
