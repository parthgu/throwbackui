import { expect, test } from "../test";
import { expectFocusRing } from "../focus-ring";

test("the keyboard goes through the pages and keeps its place on the last one", async ({ page }) => {
  await page.goto("/preview/pagination/state");
  const link = (name: string) => page.getByRole("link", { name, exact: true });
  const next = link("Go to next page");
  await expect(link("Go to previous page")).toHaveAttribute("aria-disabled", "true");
  await expectFocusRing(next);
  await page.keyboard.press("Enter");
  await expect(link("2")).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Page 3 of 3");
  await expect(next).toHaveAttribute("aria-disabled", "true");
  await expect(next).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Page 3 of 3");
  await expect(page.getByRole("listitem").first()).toHaveText("Two Lamps");
});

test("the labels of previous and next are hidden on a phone", async ({ page }) => {
  await page.goto("/preview/pagination/basic");
  const label = page.getByText("Previous", { exact: true });
  await expect(label).toBeVisible();
  await page.setViewportSize({ width: 390, height: 700 });
  await expect(label).toBeHidden();
  await expect(page.getByRole("link", { name: "Go to previous page" })).toHaveCSS("width", "40px");
});

test("the open page is filled in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Only Chromium can turn it on in a test.");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/pagination/basic");
  const fill = (name: string) =>
    page.getByRole("link", { name, exact: true }).evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await fill("2")).not.toBe(await fill("1"));
  // The gradient would cover the fill.
  await expect(page.getByRole("link", { name: "2", exact: true })).toHaveCSS("background-image", "none");
});
