import { expect, test } from "../test";

test("the bar and its text follow the value", async ({ page }) => {
  await page.goto("/preview/progress/steps");
  const bar = page.getByRole("progressbar", { name: "Spanish for travel" });
  const part = async () => {
    const [track, fill] = await Promise.all(["track", "indicator"].map((name) => page.locator(`[data-slot=progress-${name}]`).boundingBox()));
    return fill!.width / track!.width;
  };
  await expect(bar).toHaveAttribute("aria-valuetext", "3 of 8 lessons");
  expect(await part()).toBeCloseTo(3 / 8, 1);
  for (let done = 4; done <= 8; done++) await page.getByRole("button", { name: "Finish a lesson" }).click();
  await expect(bar).toHaveAttribute("aria-valuenow", "8");
  await expect.poll(part).toBeGreaterThan(0.98);
});

test("without a value it moves, and fades instead with reduced motion", async ({ page }) => {
  await page.goto("/preview/progress/indeterminate");
  const fill = page.locator("[data-slot=progress-indicator]");
  await expect(page.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
  await expect(fill).toHaveCSS("animation-name", "tb-slide");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(fill).toHaveCSS("animation-name", "pulse");
});

test("the bar and the track are visible in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Only Chromium can turn it on in a test.");
  await page.emulateMedia({ forcedColors: "active" });
  for (const example of ["basic", "flat"]) {
    await page.goto(`/preview/progress/${example}`);
    const color = (name: string) =>
      page.locator(`[data-slot=progress-${name}]`).first().evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(await color("indicator")).not.toBe(await color("track"));
    await expect(page.locator("[data-slot=progress-track]").first()).toHaveCSS("border-top-width", "1px");
  }
});
