import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/* One typeface, six sizes, three weights (tailwind.config.ts). A heading's
   weight comes from index.css (h1/h2 700, h3/h4 600): a weight or tracking
   class on a heading tag overrides it and the site drifts apart again. */
const SRC = resolve(__dirname, "..");
const VARIANT = "(?:(?:sm|md|lg|xl|2xl|max-sm|max-md|hover|focus|group-hover):)*";
const ON_HEADING = new RegExp(`(?<![\\w:-])${VARIANT}(?:font-(?:semibold|normal)|tracking-[\\w.\\[\\]-]+)(?![\\w-])`);
/* Anywhere: Tailwind's stock sizes, arbitrary sizes, weights outside
   400/600/700, a second font family, letter-spacing. */
const OFF_SCALE = new RegExp(
  `(?<![\\w:-])${VARIANT}(?:` +
    "text-(?:xs|sm|base|lg|xl|[2-9]xl|eyebrow|body-lg|display-(?:sm|md|lg|xl))" +
    "|text-\\[[0-9.]+(?:rem|px|vw)\\]|text-\\[clamp[^\\]]*\\]" +
    "|font-(?:thin|extralight|light|medium|extrabold|black|serif|display|mono|sans)" +
    "|tracking-[\\w.\\[\\]-]+" +
    ")(?![\\w-])",
  "g",
);

function tsxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return tsxFiles(p);
    return e.name.endsWith(".tsx") ? [p] : [];
  });
}

describe("headings", () => {
  it("carry no weight or tracking of their own", () => {
    const offenders: string[] = [];
    for (const file of tsxFiles(SRC)) {
      const source = readFileSync(file, "utf8");
      for (const m of source.matchAll(/<(h[1-4]|Heading)\b([^>]*?)>/gs)) {
        const hit = m[2].match(ON_HEADING);
        if (hit) offenders.push(`${relative(SRC, file)}: <${m[1]}> has "${hit[0]}"`);
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe("type scale", () => {
  it("uses only the six sizes, three weights and one family", () => {
    const offenders: string[] = [];
    for (const file of tsxFiles(SRC)) {
      const hits = readFileSync(file, "utf8").match(OFF_SCALE);
      if (hits) offenders.push(`${relative(SRC, file)}: ${[...new Set(hits)].join(", ")}`);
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
