import { describe, expect, it } from "vitest";
import { TOOLS } from "@/data/tools";
import { purchaseTax } from "./purchaseTax";
import { TOOL_PREVIEWS } from "./toolPreviews";
import { transactionCosts } from "./transactionCosts";

describe("tool previews", () => {
  it("every calculator of ours has one, and the Analyst's tools have none", () => {
    for (const tool of TOOLS) {
      expect(Boolean(TOOL_PREVIEWS[tool.slug]), tool.slug).toBe(!tool.external);
    }
  });

  it("show what the calculator itself computes", () => {
    expect(TOOL_PREVIEWS["purchase-tax"].low).toBe(purchaseTax(2_600_000, "single").total);
    const costs = transactionCosts({
      price: 2_000_000,
      status: "single",
      newBuild: false,
      viaAgent: true,
      withMortgage: true,
      privateAppraisal: false,
      mortgageAdvisor: false,
    });
    expect(TOOL_PREVIEWS["total-cost"]).toMatchObject({ low: costs.low, high: costs.high });
  });

  it("are finite, positive and plausible", () => {
    for (const [slug, p] of Object.entries(TOOL_PREVIEWS)) {
      expect(Number.isFinite(p.low) && Number.isFinite(p.high), slug).toBe(true);
      expect(p.high).toBeGreaterThanOrEqual(p.low);
    }
    // A 20/80 deal is worth less today than its sticker price.
    expect(TOOL_PREVIEWS["20-80"].low).toBeLessThan(2_000_000);
    expect(TOOL_PREVIEWS.affordability.low).toBeGreaterThan(600_000);
  });
});
