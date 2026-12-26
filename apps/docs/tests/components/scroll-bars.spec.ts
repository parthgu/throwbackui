// A page must not jump sideways when something opens over it. Scroll bars are hidden in tests, and
// take no room on a Mac, so this file gives them a width.
import { expect, test } from "../test";

test.use({ launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] } });

for (const [component, popup] of [
  ["dialog", "[data-slot=dialog-content]"],
  ["dropdown-menu", "[data-slot=dropdown-menu-content]"],
  ["toast", "[data-slot=toast]"],
] as const) {
  test(`${component} doesn't move the page`, async ({ page, browserName }) => {
    await page.setViewportSize({ width: 1200, height: 700 });
    await page.goto(`/docs/components/${component}`);
    await page.addStyleTag({ content: "::-webkit-scrollbar { width: 15px }" });
    // Safari only draws them again when they come back.
    await page.evaluate(async () => {
      for (const overflow of ["hidden", ""]) {
        document.documentElement.style.overflow = overflow;
        await new Promise(requestAnimationFrame);
      }
    });
    const width = () => page.evaluate(() => innerWidth - document.documentElement.clientWidth);
    if (browserName === "chromium") expect(await width()).toBeGreaterThan(0);

    const example = page.locator(`[data-example="${component}/basic"]`);
    const places = () =>
      page.evaluate(() =>
        [...document.querySelectorAll("header a, article h1, article h2, main h1, main h2, [data-example] button")].map(
          (el) => Math.round(el.getBoundingClientRect().x * 10) / 10,
        ),
      );
    await example.getByRole("button").first().scrollIntoViewIfNeeded();
    const before = await places();
    await example.getByRole("button").first().click();
    await expect(page.locator(popup)).toHaveCSS("opacity", "1");
    expect(await places()).toEqual(before);
    await page.keyboard.press("Escape");
    if (component !== "toast") await expect(page.locator(popup)).toHaveCount(0);
    expect(await places()).toEqual(before);
  });
}
