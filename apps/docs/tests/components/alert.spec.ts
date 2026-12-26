import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";
import { lowTextContrast } from "../contrast";

test("appears after a form fails, without moving focus", async ({ page }) => {
  await page.goto("/preview/alert/form");
  // Next.js has an alert of its own on every page.
  const alert = page.locator("[data-slot=alert]");
  await expect(alert).toHaveCount(0);
  await page.getByRole("textbox", { name: "Email" }).focus();
  await page.keyboard.press("Enter");
  await expect(alert).toHaveRole("alert");
  await expect(alert).toContainText("You’re not signed in");
  await expect(page.getByRole("textbox", { name: "Email" })).toBeFocused();
  expect(await lowTextContrast(page)).toEqual([]);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("the button is beside the text, and below it on a phone", async ({ page }) => {
  await page.goto("/preview/alert/action");
  const box = async (name: string) => (await page.locator(`[data-slot=alert-${name}]`).boundingBox())!;
  const [text, beside] = [await box("description"), await box("action")];
  expect(beside.x).toBeGreaterThanOrEqual(text.x + text.width);
  await page.setViewportSize({ width: 390, height: 700 });
  const [narrow, below] = [await box("description"), await box("action")];
  expect(below.y).toBeGreaterThanOrEqual(narrow.y + narrow.height);
  expect(below.x).toBeCloseTo(narrow.x, 0);
});
