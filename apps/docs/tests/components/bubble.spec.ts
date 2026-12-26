import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";
import { textContrast } from "../contrast";
import { expectFocusRing } from "../focus-ring";

test("keeps its shape while text streams in", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/preview/bubble/streaming");
  const log = page.getByRole("log");
  const again = page.getByRole("button", { name: "Ask again" });
  await again.focus();
  await page.keyboard.press("Enter");
  await expect(log).toHaveAttribute("aria-busy", "true");
  const reply = log.locator("[data-slot=bubble-content]").last();
  const heights: number[] = [];
  while ((await log.getAttribute("aria-busy")) === "true") {
    const box = await reply.boundingBox();
    if (box) heights.push(box.height);
  }
  await expect(reply).toContainText("wait a few days.");
  await expect(again).toBeFocused();
  // Never shorter than one line, and it only ever grows.
  expect(new Set(heights).size).toBeGreaterThan(1);
  expect(Math.min(...heights)).toBeGreaterThanOrEqual(40);
  expect(heights).toEqual(heights.toSorted((a, b) => a - b));
});

test("text is at least 4.5:1 in every tone", async ({ page }) => {
  await page.goto("/preview/bubble/variants");
  const bubbles = page.locator("[data-slot=bubble-content]");
  await expect(bubbles).toHaveCount(7);
  for (const bubble of await bubbles.all()) {
    expect.soft(await textContrast(bubble), (await bubble.textContent())!).toBeGreaterThanOrEqual(4.5);
  }
});

test("sits on the side of the person speaking, with the tight corner there", async ({ page }) => {
  await page.goto("/preview/bubble/basic");
  const mine = page.getByText("8:30, please");
  const reply = page.getByText("Yes, there are two tables left.");
  await expect(mine).toHaveCSS("border-bottom-right-radius", "6px");
  await expect(mine).toHaveCSS("border-bottom-left-radius", "20px");
  await expect(reply).toHaveCSS("border-bottom-left-radius", "6px");
  const middle = page.viewportSize()!.width / 2;
  expect((await mine.boundingBox())!.x).toBeGreaterThan(middle);
  expect((await reply.boundingBox())!.x).toBeLessThan(middle);

  await page.evaluate(() => document.documentElement.setAttribute("dir", "rtl"));
  await expect(mine).toHaveCSS("border-bottom-left-radius", "6px");
  expect((await mine.boundingBox())!.x).toBeLessThan(middle);
});

test("reactions stay on their corner on a right to left page", async ({ page }) => {
  await page.goto("/preview/bubble/reactions");
  const reaction = page.getByRole("img", { name: "Reactions: 2 hearts and a party popper" });
  const bubble = page.getByText("We got the keys!");
  const gapAtTheEnd = async (side: "left" | "right") => {
    const [a, b] = [(await reaction.boundingBox())!, (await bubble.boundingBox())!];
    return side === "right" ? b.x + b.width - a.x - a.width : a.x - b.x;
  };
  expect(await gapAtTheEnd("right")).toBeCloseTo(12, 0);
  await page.evaluate(() => document.documentElement.setAttribute("dir", "rtl"));
  expect(await gapAtTheEnd("left")).toBeCloseTo(12, 0);
});

test("links are underlined and show the focus ring, and long ones break", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/preview/bubble/long-text");
  const links = page.locator("main").getByRole("link");
  await expect(links).toHaveCount(2);
  for (const link of await links.all()) {
    await expect(link).toHaveCSS("text-decoration-line", "underline");
    await expectFocusRing(link);
  }
  for (const bubble of await page.locator("[data-slot=bubble-content]").all()) {
    expect(await bubble.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  }
});

test("a whole bubble can be a button", async ({ page }) => {
  await page.goto("/preview/bubble/suggestions");
  const button = page.getByRole("button", { name: "Where is my order?" });
  await expectFocusRing(button);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("log").getByText("Where is my order?")).toHaveCount(1);
  await page.keyboard.press("Space");
  await expect(page.getByRole("log").getByText("Where is my order?")).toHaveCount(2);
  await expect(button).toBeFocused();

  const color = () => button.evaluate((el) => getComputedStyle(el).backgroundColor);
  const rest = await color();
  await button.hover();
  await expect.poll(color).not.toBe(rest);
});

test("a failed message says so in words, and trying again keeps focus", async ({ page }) => {
  await page.goto("/preview/bubble/failed");
  await expect(page.getByRole("status").first()).toHaveText("Not sent");
  const again = page.getByRole("button", { name: "Try again" });
  await again.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status").first()).toHaveText("Sending");
  await expect(page.getByRole("status").first()).toHaveText("Not sent");
  await expect(again).toBeFocused();
});

test("has no automated accessibility problems", async ({ page }) => {
  for (const example of ["basic", "suggestions", "reactions", "failed"]) {
    await page.goto(`/preview/bubble/${example}`);
    expect.soft((await new AxeBuilder({ page }).analyze()).violations, example).toEqual([]);
  }
});

test("a border carries every shape in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Playwright can't force colors in WebKit");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/bubble/variants");
  for (const bubble of await page.locator("[data-slot=bubble-content]").all()) {
    if ((await bubble.textContent())!.startsWith("Ghost")) continue;
    await expect(bubble).toHaveCSS("border-top-width", "1px");
    await expect(bubble).not.toHaveCSS("border-top-color", /rgba/);
  }
});
