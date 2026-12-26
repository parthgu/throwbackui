import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";

test("the menu opens with the keyboard and has the levels in between", async ({ page }) => {
  await page.goto("/preview/breadcrumb/menu");
  const button = page.getByRole("button", { name: "Show the folders in between" });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menu")).toHaveCSS("opacity", "1");
  await expect(page.getByRole("menuitem")).toHaveText(["Clients", "Harbor Studio", "2026"]);
  expect((await new AxeBuilder({ page }).exclude("[data-base-ui-focus-guard]").disableRules("region").analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
});

test("links are at least 24 px high, and a long path wraps", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/preview/breadcrumb/separator");
  for (const link of await page.getByRole("link").all()) {
    const { width, height } = (await link.boundingBox())!;
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  }
  const [first, last] = [page.getByRole("link").first(), page.getByText("Sunset at the river.jpg")];
  expect((await last.boundingBox())!.y).toBeGreaterThan((await first.boundingBox())!.y + 10);
});
