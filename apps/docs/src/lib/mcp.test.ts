import { describe, expect, it } from "vitest";
import data from "../generated/mcp.json";
import tokens from "../generated/tokens.json";
import { getComponent, getGuide, getTokens, parts, searchDocs } from "./mcp";

const names = data.components.map(({ name }) => name);
const guides = data.guides.map(({ name }) => name);
const firstHit = (query: string) => searchDocs(query).text.match(/^## (\S+)/m)?.[1];

describe("searchDocs", () => {
  it("lists every component and guide without a query", () => {
    for (const query of [undefined, "", "  "]) {
      const { text } = searchDocs(query);
      for (const name of [...names, ...guides]) expect(text).toContain(`- ${name}: `);
    }
  });

  it.each([
    ["pick a date", "date-picker"],
    ["dates", "date-picker"],
    ["a button that deletes something", "button"],
    ["a short notification after saving", "toast"],
    ["loading spinner", "spinner"],
    ["dropdown", "dropdown-menu"],
    ["chat message", "bubble"],
    ["change the colors of the theme", "handbook/theming"],
    ["install in next.js", "quick-start"],
    ["AlertDialog", "alert-dialog"],
    ["command palette", "command"],
    ["pick a country", "combobox"],
    ["bottom sheet", "drawer"],
    ["right click menu", "context-menu"],
    ["upload progress bar", "progress"],
    ["loading placeholder", "skeleton"],
    ["pages of a long list", "pagination"],
    ["app navigation at the side", "sidebar"],
    ["notice about a failed payment", "alert"],
    ["keyboard shortcut", "kbd"],
    ["rows and columns of data", "table"],
    ["scroll a chat while it streams", "message-scroller"],
    ["microphone listening", "voice-wave"],
    ["tool call of an agent", "tool"],
    ["thinking of the model", "reasoning"],
    ["approve before an agent sends something", "confirmation"],
    ["pointer of an ai agent", "agent-cursor"],
  ])("finds %s", (query, name) => {
    expect(firstHit(query)).toBe(name);
  });

  it("says when to use a component and what to use instead", () => {
    const { text } = searchDocs("select");
    expect(text).toContain("Use it when:");
    expect(text).toContain("When to use something else:");
  });

  it("lists everything if nothing matches", () => {
    const { text, isError } = searchDocs("zzz (");
    expect(text).toContain('Nothing matches "zzz ("');
    expect(text).toContain("- button: ");
    expect(isError).toBeUndefined();
  });
});

describe("getComponent", () => {
  it.each(names)("has every part of %s", (name) => {
    const component = data.components.find((found) => found.name === name)!;
    const answers = Object.fromEntries(parts.map((part) => [part, getComponent(name, part)]));
    for (const { text, isError } of Object.values(answers)) {
      expect(isError).toBeUndefined();
      expect(text).toMatch(/^# /);
      // About 10,000 tokens, where some clients start to warn.
      expect(text.length).toBeLessThan(40_000);
    }
    expect(answers.docs!.text).toBe(component.docs);
    expect(answers.props!.text).toMatch(/^# .+: props\n\n### /);
    expect(answers.props!.text).not.toContain("\n## ");
    expect(answers.examples!.text.match(/^## /gm)!.length).toBeGreaterThanOrEqual(3);
    expect(answers.source!.text).toContain("export {");
  });

  it("includes the hooks that the source imports", () => {
    expect(getComponent("checkbox", "source").text).toContain("## packages/react/src/hooks/use-form-reset.ts");
  });

  it("accepts the ways a name can be written", () => {
    for (const name of ["date-picker", "Date Picker", "DatePicker", "date_picker"]) {
      expect(getComponent(name).text).toMatch(/^# Date Picker\n/);
    }
  });

  it.each([
    ["buton", "button"],
    ["DialogTitle", "dialog"],
    ["dropdown", "dropdown-menu"],
    ["Toaster", "toast"],
    ["modal", "dialog"],
    ["colors", "handbook/colors (guide)"],
  ])("suggests a name for %s", (wrong, right) => {
    const { text, isError } = getComponent(wrong);
    expect(isError).toBe(true);
    expect(text).toContain(`There is no component called "${wrong}".`);
    expect(text).toContain(`- ${right}`);
  });

  it("makes no suggestion for a name like no other", () => {
    for (const wrong of ["qqqqqqqq", "???", "../../etc/passwd", "constructor"]) {
      const { text, isError } = getComponent(wrong);
      expect(isError).toBe(true);
      expect(text).toContain("Call search_docs");
    }
  });
});

describe("getGuide", () => {
  it("has every guide, with and without its folder", () => {
    for (const { name, content } of data.guides) {
      expect(getGuide(name).text).toBe(content);
      expect(getGuide(name.split("/").at(-1)!).text).toBe(content);
    }
  });

  it("points to the component if it was one", () => {
    expect(getGuide("button")).toMatchObject({ isError: true, text: expect.stringContaining("- button (component)") });
  });
});

describe("getTokens", () => {
  it("has the rules and every token", () => {
    const { text } = getTokens();
    expect(text).toMatch(/^# Design Principles\n/);
    for (const { name, value } of tokens.flatMap((group) => group.tokens)) {
      expect(text).toContain(`| \`${name}\` | \`${value}\` |`);
    }
  });
});
