import { expect, test } from "../test";

test("nothing moves when the content replaces it", async ({ page }) => {
  await page.goto("/preview/skeleton/loading");
  const list = page.getByRole("list");
  await expect(list).toHaveAttribute("aria-busy", "true");
  const before = (await list.boundingBox())!;
  await page.getByRole("button", { name: "Finish loading" }).click();
  await expect(page.getByRole("status")).toHaveText("Members loaded");
  await expect(list).toHaveAttribute("aria-busy", "false");
  expect(Math.abs((await list.boundingBox())!.height - before.height)).toBeLessThanOrEqual(1);
});

test("pulses, but not with reduced motion", async ({ page }) => {
  await page.goto("/preview/skeleton/basic");
  const block = page.locator("[data-slot=skeleton]").first();
  await expect(block).toHaveCSS("animation-name", "pulse");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(block).toHaveCSS("animation-name", "none");
});
