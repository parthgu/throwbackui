import { readFileSync } from "node:fs";
import { lint } from "@google/design.md/linter";
import { describe, expect, it } from "vitest";

const file = readFileSync("public/DESIGN.md", "utf8");
const themes = { light: file, dark: file.replace(/"\{colors\.light\./g, '"{colors.dark.') };

describe("DESIGN.md", () => {
  // This includes references that lead nowhere, sections out of order, and contrast below 4.5:1.
  it.each(Object.entries(themes))("passes the checker in the %s theme", (_, text) => {
    // Most colors are borders and gradients, and the format has no place for those in a component.
    const findings = lint(text).findings.filter(({ rule }) => rule !== "orphaned-tokens" && rule !== "token-summary");
    expect(findings).toEqual([]);
  });

  it("says what every color is for", () => {
    const { designSystem, documentSections } = lint(file);
    const names = [...designSystem.colors.keys()].map((path) => path.replace(/^(light|dark)\./, ""));
    expect(names).toContain("canvas");
    const text = documentSections.find(({ heading }) => heading === "Colors")?.content ?? "";
    // `gel-*` stands for all colors that start with gel-.
    const explained = [...text.matchAll(/`([\w-]+\*?)`/g)].map(([, name = ""]) => name);
    const missing = names.filter((name) => {
      const fits = (entry: string) => (entry.endsWith("*") ? name.startsWith(entry.slice(0, -1)) : name === entry);
      return name !== "on-primary" && !explained.some(fits);
    });
    expect(missing).toEqual([]);
  });
});
