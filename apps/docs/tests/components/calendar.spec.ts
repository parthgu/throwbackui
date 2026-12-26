import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { tokenColor } from "../focus-ring";
import { textContrast } from "../contrast";

const today = new Date(2026, 11, 9, 12);
// Presses only count once the page runs in the browser.
const open = (page: Page, example: string) => page.goto(`/preview/calendar/${example}`, { waitUntil: "networkidle" });
const focusedDay = (page: Page) =>
  page.evaluate(() => (document.activeElement as HTMLElement).dataset.day);
const picked = "[data-selected-single=true]";

test.beforeEach(({ page }) => page.clock.setFixedTime(today));

test("works by keyboard", async ({ page }) => {
  await open(page, "basic");
  await page.locator(picked).focus();
  const steps = [
    ["ArrowRight", "12/17/2026"],
    ["ArrowDown", "12/24/2026"],
    ["ArrowLeft", "12/23/2026"],
    ["ArrowUp", "12/16/2026"],
    ["Home", "12/13/2026"],
    ["End", "12/19/2026"],
    ["PageDown", "1/19/2027"],
    ["PageUp", "12/19/2026"],
    ["Shift+PageDown", "12/19/2027"],
    ["Shift+PageUp", "12/19/2026"],
    ["ArrowDown", "12/26/2026"],
    ["ArrowDown", "1/2/2027"],
  ] as const;
  for (const [key, day] of steps) {
    await page.keyboard.press(key);
    await expect.poll(() => focusedDay(page), key).toBe(day);
  }
  await expect(page.getByRole("status")).toHaveText("January 2027");

  for (const [key, day] of [["Enter", "1/2/2027"], ["Space", "1/3/2027"]] as const) {
    await page.keyboard.press(key);
    await expect(page.locator(picked)).toHaveAttribute("data-day", day);
    expect(await focusedDay(page)).toBe(day);
    await page.keyboard.press("ArrowRight");
  }
});

test("Tab reaches the month buttons and then the picked day", async ({ page, browserName }) => {
  // Safari only tabs to buttons when a system setting is on.
  test.skip(browserName === "webkit");
  await open(page, "basic");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Go to the Previous Month" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Go to the Next Month" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(picked)).toBeFocused();
});

test("picking the chosen day again clears it", async ({ page }) => {
  await open(page, "basic");
  await page.locator(picked).click();
  await expect(page.locator(picked)).toHaveCount(0);
});

test("says the whole date, and marks today", async ({ page }) => {
  await open(page, "basic");
  await expect(page.getByRole("button", { name: "Wednesday, December 16, 2026, selected" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Today, Wednesday, December 9, 2026" })).toBeVisible();
});

test("a range starts over on the third press", async ({ page }) => {
  await open(page, "range");
  const day = (name: string) => page.locator(`td:not([data-outside]) [data-day="${name}"]`);
  await expect(page.locator("[data-range-start=true]")).toHaveAttribute("data-day", "12/28/2026");
  await expect(page.locator("[data-range-end=true]")).toHaveAttribute("data-day", "1/6/2027");
  await expect(page.locator("[data-range-middle=true]")).toHaveCount(8);
  await day("12/30/2026").click();
  await expect(page.locator("[data-range-end=true]")).toHaveAttribute("data-day", "12/30/2026");
});

test("several days stop at five", async ({ page }) => {
  await open(page, "multiple");
  for (const day of ["12/1/2026", "12/2/2026"]) {
    await page.locator(`[data-day="${day}"]`).click();
  }
  await expect(page.getByText("5 of 5 office days picked")).toBeVisible();
  await expect(page.locator(`[data-day="12/4/2026"]`)).toBeDisabled();
  await page.locator(`[data-day="12/8/2026"]`).click();
  await expect(page.getByText("4 of 5 office days picked")).toBeVisible();
});

test("the dropdowns change the month and the year", async ({ page }) => {
  await open(page, "dropdowns");
  await page.getByRole("combobox", { name: "Year" }).selectOption("1960");
  await page.getByRole("combobox", { name: "Month" }).selectOption({ label: "Feb" });
  await expect(page.getByRole("grid", { name: "February 1960" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Monday, February 29, 1960" })).toBeVisible();
});

test("days that are turned off can't be picked, and the arrow keys skip them", async ({ page }) => {
  await open(page, "disabled");
  await expect(page.getByRole("button", { name: "Saturday, December 12, 2026" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Tuesday, December 8, 2026" })).toBeDisabled();
  await page.locator(`[data-day="12/11/2026"]`).focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => focusedDay(page)).toBe("12/14/2026");
});

test("another language brings its words, digits and direction", async ({ page }) => {
  await open(page, "language");
  await expect(page.getByRole("grid", { name: "ديسمبر ٢٠٢٦" })).toBeVisible();
  await page.locator(picked).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(":focus")).toHaveText("١٧");
});

test("days are about 44px on a phone and shrink to fit a small one", async ({ page }) => {
  await open(page, "basic");
  const day = page.locator("[data-day]").first();
  await page.setViewportSize({ width: 390, height: 844 });
  const { width, height } = (await day.boundingBox())!;
  expect(width).toBeCloseTo(44, 0);
  expect(height).toBeCloseTo(44, 0);
  await page.setViewportSize({ width: 320, height: 640 });
  expect((await day.boundingBox())!.width).toBeGreaterThan(34);
});

test("the month is not covered by its buttons with text at 200%", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "basic");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  const label = (await page.getByRole("status").boundingBox())!;
  const before = (await page.getByRole("button", { name: "Go to the Previous Month" }).boundingBox())!;
  const after = (await page.getByRole("button", { name: "Go to the Next Month" }).boundingBox())!;
  expect(before.x + before.width).toBeLessThanOrEqual(label.x + 1);
  expect(label.x + label.width).toBeLessThanOrEqual(after.x + 1);
});

test("a focused day has a ring", async ({ page }) => {
  await open(page, "basic");
  await page.keyboard.press("Tab");
  await page.locator(picked).focus();
  await expect(page.locator(picked)).toHaveCSS("outline-style", "solid");
  await expect(page.locator(picked)).toHaveCSS("outline-width", "2px");
  await expect(page.locator(picked)).toHaveCSS("outline-color", await tokenColor(page, "--tb-ring"));
});

test("text is at least 4.5:1", async ({ page }) => {
  const check = async (targets: Record<string, string>) => {
    for (const [name, target] of Object.entries(targets)) {
      expect.soft(await textContrast(page.locator(target).first()), name).toBeGreaterThanOrEqual(4.5);
    }
  };
  await open(page, "basic");
  await check({ "picked day": picked, "day outside the month": "[data-outside=true] button", weekday: "th" });
  await open(page, "range");
  await check({ "end of a range": "[data-range-end=true]", "day inside a range": "[data-range-middle=true]" });
});

for (const example of ["basic", "range", "multiple", "dropdowns", "disabled", "language"]) {
  test(`${example} has no automated accessibility problems`, async ({ page }) => {
    await open(page, example);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

for (const timezoneId of ["Pacific/Kiritimati", "Pacific/Pago_Pago"]) {
  test(`shows the same days in ${timezoneId}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ timezoneId, baseURL });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.stack ?? String(error)));
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    await open(page, "basic");
    await expect(page.locator(picked)).toHaveAttribute("data-day", "12/16/2026");
    await page.locator(`[data-day="12/17/2026"]`).click();
    await expect(page.locator(picked)).toHaveText("17");
    expect(errors).toEqual([]);
    await context.close();
  });
}
