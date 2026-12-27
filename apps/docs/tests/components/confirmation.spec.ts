import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";
import { expectFocusRing } from "../focus-ring";

test("the answer replaces the buttons and gets focus", async ({ page }) => {
  await page.goto("/preview/confirmation/basic");
  await expect(page.getByRole("group", { name: "Send the invoice to Amara Osei?" })).toBeVisible();
  await expectFocusRing(page.getByRole("button", { name: "Don't send" }));
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Send invoice" })).toBeFocused();
  await page.keyboard.press("Enter");
  const answer = page.getByRole("group", { name: "You approved sending the invoice" });
  await expect(answer).toBeFocused();
  await expect(answer.getByRole("button")).toHaveCount(0);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("the buttons wrap on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto("/preview/confirmation/basic");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  for (const name of ["Don't send", "Send invoice"]) {
    const { x, width } = (await page.getByRole("button", { name }).boundingBox())!;
    expect(x).toBeGreaterThan(0);
    expect(x + width).toBeLessThan(320);
  }
});

test("focus moves to the tool when the question goes away", async ({ page }) => {
  await page.goto("/preview/confirmation/with-tool");
  await expect(page.getByRole("group")).toHaveAccessibleDescription(/€20 per person/);
  await page.getByRole("button", { name: "Book table" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("[data-slot=tool-header]")).toBeFocused();
});
