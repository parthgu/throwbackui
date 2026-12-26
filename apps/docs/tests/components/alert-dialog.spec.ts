import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { lowTextContrast } from "../contrast";

const tabKey = (browser: string) => (browser === "webkit" ? "Alt+Tab" : "Tab");
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const alert = (page: Page) => page.getByRole("alertdialog");
const settled = (page: Page) => expect(alert(page)).toHaveCSS("opacity", "1");

test("starts on the safe answer, keeps focus in, and gives it back", async ({ page, browserName }) => {
  await page.goto("/preview/alert-dialog/basic");
  await button(page, "Delete project").focus();
  await page.keyboard.press("Enter");
  await expect(alert(page)).toHaveAccessibleName("Delete “Spring launch”?");
  await expect(alert(page)).toHaveAccessibleDescription(/removes 24 files/);
  await expect(button(page, "Cancel")).toBeFocused();
  await page.keyboard.press(tabKey(browserName));
  await expect(alert(page).getByRole("button", { name: "Delete project" })).toBeFocused();
  await page.keyboard.press(tabKey(browserName));
  await expect(button(page, "Cancel")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(alert(page)).toBeHidden();
  await expect(button(page, "Delete project")).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(button(page, "Cancel")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(alert(page)).toBeHidden();
  await expect(button(page, "Delete project")).toBeFocused();
});

test("a press outside doesn't close it", async ({ page }) => {
  await page.goto("/preview/alert-dialog/basic");
  await button(page, "Delete project").click();
  await settled(page);
  await page.mouse.click(20, 20);
  await page.waitForTimeout(300);
  await expect(alert(page)).toBeVisible();
});

test("stays open until the action is done", async ({ page }) => {
  await page.goto("/preview/alert-dialog/loading");
  await button(page, "Cancel plan").click();
  await alert(page).getByRole("button", { name: "Cancel plan" }).click();
  await expect(button(page, "Keep the plan")).toBeDisabled();
  await page.keyboard.press("Escape");
  await expect(alert(page)).toBeVisible();
  await expect(alert(page)).toBeHidden();
  await expect(button(page, "Cancel plan")).toBeFocused();
});

test("a long text scrolls, and the buttons stay in reach", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto("/preview/alert-dialog/media");
  await page.locator("[data-slot=alert-dialog-trigger]").click();
  await settled(page);
  await alert(page).locator("[data-slot=alert-dialog-description]").evaluate((el) => (el.textContent = `${el.textContent} `.repeat(20)));
  await expect(button(page, "Cancel")).toBeInViewport({ ratio: 1 });
  await alert(page).evaluate((el) => el.scrollTo(0, el.scrollHeight));
  const text = (await alert(page).getByText("Tomas loses access").boundingBox())!;
  expect(text.y + text.height).toBeLessThanOrEqual((await button(page, "Cancel").boundingBox())!.y);
  await button(page, "Cancel").click();
  await expect(alert(page)).toBeHidden();
});

for (const width of [320, 1440]) {
  for (const example of ["basic", "media", "small", "loading"]) {
    test(`${example} is accessible, readable and on the screen at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 700 });
      await page.goto(`/preview/alert-dialog/${example}`);
      await page.locator("[data-slot=alert-dialog-trigger]").click();
      await settled(page);
      expect((await new AxeBuilder({ page }).include("[role=alertdialog]").analyze()).violations).toEqual([]);
      expect(await lowTextContrast(page)).toEqual([]);
      const box = (await alert(page).boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(16);
      expect(box.x + box.width).toBeLessThanOrEqual(width - 16);
      if (example !== "small") return;
      const [no, yes] = await Promise.all(["Not now", "Allow"].map((name) => button(page, name).boundingBox()));
      expect(Math.abs(no!.width - yes!.width)).toBeLessThanOrEqual(1);
    });
  }
}
