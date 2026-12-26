import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";
import { expectFocusRing } from "../focus-ring";

test("grows with the text, then closes and says how long it took", async ({ page }) => {
  await page.goto("/preview/reasoning/basic");
  const content = page.locator("[data-slot=reasoning-content]");
  await expect(page.getByRole("button", { name: "Thought", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Think again" }).click();
  await expect(page.getByRole("button", { name: "Thinking…" })).toHaveAttribute("aria-expanded", "true");
  await expect(content).toContainText("Spring is the best time");
  // The panel is as high as the text in it, also after the text has grown.
  expect(await content.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThan(2);
  await expect(page.getByRole("button", { name: /^Thought for \d seconds$/ })).toHaveAttribute("aria-expanded", "false");
  await expect(content).toHaveCount(0);
});

test("opens and closes with the keyboard", async ({ page }) => {
  await page.goto("/preview/reasoning/saved");
  const trigger = page.getByRole("button", { name: "Thought for 12 seconds" });
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await expectFocusRing(trigger);
  await page.keyboard.press("Enter");
  await expect(page.locator("[data-slot=reasoning-content]")).toHaveCount(0);
  await page.keyboard.press("Space");
  await expect(page.locator("[data-slot=reasoning-content]")).toBeVisible();
});
