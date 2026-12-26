import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";
import { expectFocusRing } from "../focus-ring";

test("scrolls sideways with the keyboard when it is too wide", async ({ page, browserName }) => {
  await page.goto("/preview/table/basic");
  const frame = page.locator("[data-slot=table-container]");
  await expect(frame).not.toHaveAttribute("tabindex");
  await page.setViewportSize({ width: 320, height: 700 });
  await expect(frame).toHaveAttribute("tabindex", "0");
  await expectFocusRing(frame);
  // Playwright's WebKit doesn't scroll sideways with the keyboard, in any element.
  if (browserName !== "webkit") {
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => frame.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("sorts by a column, and says how", async ({ page }) => {
  await page.goto("/preview/table/sorting");
  const heading = (name: string) => page.getByRole("columnheader", { name });
  const first = page.getByRole("row").nth(1);
  await expect(heading("Price")).toHaveAttribute("aria-sort", "ascending");
  await expect(first).toContainText("Ghent");
  await page.getByRole("button", { name: "Price" }).focus();
  await page.keyboard.press("Enter");
  await expect(heading("Price")).toHaveAttribute("aria-sort", "descending");
  await expect(first).toContainText("Oslo");
  await page.getByRole("button", { name: "City" }).focus();
  await page.keyboard.press("Enter");
  await expect(heading("Price")).not.toHaveAttribute("aria-sort");
  await expect(first).toContainText("Bologna");
});

test("rows can be selected", async ({ page }) => {
  await page.goto("/preview/table/selection");
  const all = page.getByRole("checkbox", { name: "Select all files" });
  await expect(all).toHaveAttribute("aria-checked", "mixed");
  await all.click();
  await expect(page.getByRole("status")).toHaveText("4 of 4 selected");
  await expect(page.locator("tr[data-state=selected]")).toHaveCount(4);
  await page.getByRole("checkbox", { name: "Select Contract.docx" }).click();
  await expect(page.getByRole("status")).toHaveText("3 of 4 selected");
});

test("lines up with the title of a card", async ({ page }) => {
  await page.goto("/preview/table/in-card");
  const left = (name: string) =>
    page.getByText(name, { exact: true }).evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getBoundingClientRect().x;
    });
  expect(await left("Mina Sato")).toBeCloseTo(await left("Members"), 0);
});
