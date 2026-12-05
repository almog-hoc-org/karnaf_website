import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/* Every heading sets in the display serif at one weight — the rule lives
   in index.css (h1–h4). A weight, family or negative-tracking class on a
   heading tag overrides it and the site drifts apart again. */
const SRC = resolve(__dirname, "..");
const FORBIDDEN =
  /(?<![\w:-])(?:(?:sm|md|lg|xl|max-sm):)?(?:font-(?:black|extrabold|semibold|medium|normal|light|sans)|tracking-tight(?:er)?|tracking-\[-[^\]]+\])(?![\w-])/;

function tsxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return tsxFiles(p);
    return e.name.endsWith(".tsx") ? [p] : [];
  });
}

describe("headings", () => {
  it("carry no weight, family or negative tracking of their own", () => {
    const offenders: string[] = [];
    for (const file of tsxFiles(SRC)) {
      const source = readFileSync(file, "utf8");
      for (const m of source.matchAll(/<(h[1-4]|Heading)\b([^>]*?)>/gs)) {
        const hit = m[2].match(FORBIDDEN);
        if (hit) offenders.push(`${relative(SRC, file)}: <${m[1]}> has "${hit[0]}"`);
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe("copy built from constants", () => {
  it('never glues ל onto a name that starts with ה ("להקורס")', () => {
    const offenders = tsxFiles(SRC).filter((file) => /ל\$?\{COURSE_(SHORT_)?NAME\}|להקורס/.test(readFileSync(file, "utf8")));
    expect(offenders.map((f) => relative(SRC, f))).toEqual([]);
  });
});
