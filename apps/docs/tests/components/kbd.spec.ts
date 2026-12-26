import { expect, test } from "../test";

test("takes the color of a button, and is part of its name", async ({ page }) => {
  await page.goto("/preview/kbd/in-button");
  const button = page.getByRole("button", { name: "Cancel Esc" });
  const color = await button.evaluate((el) => getComputedStyle(el).color);
  await expect(button.locator("kbd")).toHaveCSS("color", color);
});

test("fits in a tooltip", async ({ page }) => {
  await page.goto("/preview/kbd/in-tooltip");
  await page.getByRole("button", { name: "Print" }).focus();
  const tooltip = page.locator("[data-slot=tooltip-content]");
  await expect(tooltip).toHaveCSS("opacity", "1");
  const [outer, inner] = [(await tooltip.boundingBox())!, (await tooltip.locator("kbd").last().boundingBox())!];
  expect(inner.x + inner.width).toBeLessThan(outer.x + outer.width);
  expect(inner.y).toBeGreaterThan(outer.y);
  expect(inner.y + inner.height).toBeLessThan(outer.y + outer.height);
});
