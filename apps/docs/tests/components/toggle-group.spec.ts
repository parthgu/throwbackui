import { expect, test, type Page } from "../test";
import { edgeContrast } from "../contrast";

const pressed = (page: Page) =>
  page.getByRole("button", { pressed: true }).evaluateAll((items) =>
    items.map((item) => item.getAttribute("aria-label") ?? item.textContent),
  );

test("keyboard: one stop, arrow keys, Home, End, Enter and Space", async ({ page }) => {
  await page.goto("/preview/toggle-group/basic");
  const item = (name: string) => page.getByRole("button", { name });
  await item("Bold").focus();
  await page.keyboard.press("ArrowRight");
  await expect(item("Italic")).toBeFocused();
  await page.keyboard.press("Space");
  expect(await pressed(page)).toEqual(["Bold", "Italic", "Underline"]);
  await page.keyboard.press("Enter");
  expect(await pressed(page)).toEqual(["Bold", "Underline"]);
  await page.keyboard.press("End");
  await expect(item("Underline")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(item("Bold")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(item("Underline")).toBeFocused();
  await page.keyboard.press("Home");
  await expect(item("Bold")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("group").locator(":focus")).toHaveCount(0);
});

test("the up and down keys move through a vertical group", async ({ page }) => {
  await page.goto("/preview/toggle-group/vertical");
  await page.getByRole("button", { name: "Traffic" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("button", { name: "Bus stops" })).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(page.getByRole("button", { name: "Traffic" })).toBeFocused();
});

test("a pressed item has an edge of 3:1, and one that is not pressed is lighter", async ({ page }) => {
  await page.goto("/preview/toggle-group/disabled");
  expect(await edgeContrast(page.getByRole("button", { name: "Photos" }))).toBeGreaterThanOrEqual(3);
  await page.goto("/preview/toggle-group/single");
  expect(await edgeContrast(page.getByRole("button", { name: "Not helpful" }))).toBeLessThan(2);
});

test("an item with only an icon is square in every size", async ({ page }) => {
  await page.goto("/preview/toggle-group/sizes");
  const sizes = await page.getByRole("button").evaluateAll((items) =>
    items.map((item) => [item.clientWidth + 2, item.clientHeight + 2]),
  );
  expect(sizes).toEqual([32, 32, 32, 40, 40, 40, 48, 48, 48].map((size) => [size, size]));
});

test("pressed is filled in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Only Chromium can turn this mode on.");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/toggle-group/basic");
  const fill = (name: string) =>
    page.getByRole("button", { name }).evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await fill("Bold")).not.toBe(await fill("Italic"));
});
