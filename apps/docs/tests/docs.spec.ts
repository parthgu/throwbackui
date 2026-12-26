// These run on every component without being told about it. What only one component does is tested
// in tests/components/<name>.spec.ts.
import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "./test";
import { lowTextContrast } from "./contrast";

const read = (name: string) =>
  JSON.parse(readFileSync(new URL(`../src/generated/${name}.json`, import.meta.url), "utf8"));
const nav: { items: { title: string; url: string }[] }[] = read("nav");
const pages = nav.flatMap(({ items }) => items.map(({ url }) => url));
const previews: Record<string, string[]> = read("previews");

const sideways = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

const errors: string[] = [];
test.beforeEach(({ page }) => {
  errors.length = 0;
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => {
    // Firefox says this about every script that moves something while a page scrolls, such as a scroll bar.
    if (message.text().includes("scroll-linked positioning effect")) return;
    if (message.type() === "error" || message.type() === "warning") errors.push(message.text());
  });
});

for (const url of pages) {
  test(`page ${url}`, async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await sideways(page), `at ${width}px`).toBe(0);
    }
    expect(errors).toEqual([]);

    const markdown = await page.request.get(url, { headers: { accept: "text/markdown" } });
    expect(markdown.headers()["content-type"]).toContain("text/markdown");
    expect(await markdown.text()).toMatch(/^# /);
  });
}

test("DESIGN.md opens as Markdown", async ({ request }) => {
  const response = await request.get("/DESIGN.md");
  expect(response.headers()["content-type"]).toContain("text/markdown");
  expect(await response.text()).toMatch(/^---\nversion: alpha\nname: Throwback UI\n/);
});

for (const [component, examples] of Object.entries(previews)) {
  test(`${component} examples`, async ({ page, browserName }) => {
    test.slow();
    for (const example of examples) {
      await test.step(example, async () => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(`/preview/${component}/${example}`);
        expect.soft(await lowTextContrast(page), `${example}: text below 4.5:1`).toEqual([]);
        await page.setViewportSize({ width: 320, height: 844 });
        expect.soft(await sideways(page), `${example}: scrolls sideways at 320px`).toBe(0);
        // Safari only tabs to buttons and links when a system setting is on.
        if (browserName !== "webkit") {
          expect.soft(await missingFocusRings(page), `${example}: no focus ring`).toEqual([]);
        }
      });
    }
    expect(errors).toEqual([]);
  });
}

/** Tabs through the page once, and lists what can be reached but doesn't show the ring. */
async function missingFocusRings(page: Page) {
  const missing: string[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    const found = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body || !el.closest("main, [data-base-ui-portal]")) return null;
      const all = [...document.querySelectorAll("*")];
      const name = `${el.tagName.toLowerCase()}[${el.getAttribute("role") ?? ""}] "${(el.getAttribute("aria-label") ?? el.textContent ?? "").trim().slice(0, 40)}"`;
      // An input inside a larger control puts the ring on that control.
      const near = [el, el.parentElement, el.parentElement?.parentElement].filter((at) => at != null);
      const ring = near.some((at) => {
        const { outlineStyle, outlineWidth, outlineColor } = getComputedStyle(at);
        const alpha = /\/ 0\)|, 0\)$/.test(outlineColor);
        return outlineStyle !== "none" && outlineStyle !== "auto" && parseFloat(outlineWidth) >= 2 && !alpha;
      });
      return { id: String(all.indexOf(el)), name, ring };
    });
    if (!found || seen.has(found.id)) break;
    seen.add(found.id);
    if (!found.ring) missing.push(found.name);
  }
  return missing;
}

test("a sample can be copied while it is folded", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "Only Chromium lets a test read the clipboard.");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/docs/components/bubble");
  const fold = page.getByRole("button", { name: "Show all the code" }).first();
  await fold.focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Copy code" }).and(page.locator(":focus"))).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain("export default function");
});

test("a path inside the npm package is the same for both installs", async ({ page }) => {
  await page.goto("/docs/agents/llms-txt");
  await expect(page.getByText("node_modules/")).toHaveText(
    "node_modules/@throwbackui/react/dist/docs/components/button.md",
  );
});

test("the package manager is remembered and changes every command", async ({ page, context, browserName }) => {
  const shown = (text: string) => page.getByText(text).filter({ visible: true });
  const choose = (name: string) =>
    page.getByRole("group", { name: "Package manager" }).filter({ visible: true }).first().getByRole("button", { name, exact: true });

  await page.goto("/docs/components/button");
  await expect(shown("npx shadcn@latest add parthgu/throwbackui/button")).toHaveCount(1);
  await choose("pnpm").click();
  await expect(shown("npx shadcn")).toHaveCount(0);
  await expect(shown("pnpm dlx shadcn@latest add parthgu/throwbackui/button")).toHaveCount(1);
  // Pressing the chosen one again keeps it.
  await choose("pnpm").click();
  await expect(choose("pnpm")).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("radio", { name: "npm package" }).click();
  await expect(shown("pnpm add @throwbackui/react @base-ui/react")).toHaveCount(1);
  if (browserName === "chromium") {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const install = page.locator("[data-manager-only=pnpm]").filter({ hasText: "pnpm add", visible: true });
    await install.getByRole("button", { name: "Copy code" }).click();
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe("pnpm add @throwbackui/react @base-ui/react");
  }

  await page.goto("/docs/quick-start");
  await expect(choose("pnpm")).toHaveAttribute("aria-pressed", "true");
  await expect(shown("pnpm dlx shadcn@latest init")).toHaveCount(1);
  await choose("bun").click();
  await expect(shown("bun add @throwbackui/react @base-ui/react")).toHaveCount(1);
  await expect(shown("bunx --bun skills add parthgu/throwbackui")).toHaveCount(1);
});
