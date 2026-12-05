import { describe, expect, it } from "vitest";
import { deals } from "./deals";

describe("deals", () => {
  it("every row is a plausible signed deal", () => {
    for (const d of deals) {
      expect(d.signed).toMatch(/^20\d\d-(0[1-9]|1[0-2])$/);
      expect(d.paid).toBeGreaterThan(100_000);
      expect(d.asking).toBeGreaterThanOrEqual(d.paid * 0.5);
      expect(d.city.trim().length).toBeGreaterThan(1);
      expect(d.rooms).toBeGreaterThan(0);
    }
  });
});
