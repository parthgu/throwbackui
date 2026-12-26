import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { lowTextContrast } from "../contrast";
import { expectFocusRing } from "../focus-ring";

const tabKey = (browser: string) => (browser === "webkit" ? "Alt+Tab" : "Tab");
const name = (page: Page, text: string) => page.getByRole("menubar").getByRole("menuitem", { name: text, exact: true });
const item = (page: Page, text: string | RegExp) => page.getByRole("menu").getByRole("menuitem", { name: text });

test("is one Tab stop, and the arrow keys move along the bar", async ({ page, browserName }) => {
  await page.goto("/preview/menubar/basic");
  await page.keyboard.press(tabKey(browserName));
  await expect(name(page, "File")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(name(page, "Edit")).toBeFocused();
  await expectFocusRing(name(page, "Edit"));
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(name(page, "Help")).toBeFocused();
  await page.keyboard.press(tabKey(browserName));
  await expect(page.getByRole("menubar").locator(":focus")).toHaveCount(0);
});

test("menus open, change and close with the keyboard", async ({ page }) => {
  await page.goto("/preview/menubar/basic");
  for (const key of ["Enter", "Space", "ArrowDown"]) {
    await name(page, "File").focus();
    await page.keyboard.press(key);
    await expect(item(page, /New document/)).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(name(page, "File")).toBeFocused();
  }
  await page.keyboard.press("Enter");
  await expect(item(page, /New document/)).toBeFocused();
  await page.keyboard.press("p");
  await expect(item(page, /Print/)).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(item(page, /New document/)).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(item(page, /Undo/)).toBeVisible();
  await expect(item(page, /New document/)).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(name(page, "Edit")).toBeFocused();
});

test("with a menu open, the pointer opens the others", async ({ page }) => {
  await page.goto("/preview/menubar/basic");
  await name(page, "Edit").hover();
  await page.waitForTimeout(300);
  await expect(page.getByRole("menu")).toHaveCount(0);
  await name(page, "File").click();
  await expect(item(page, /New document/)).toBeVisible();
  await name(page, "Edit").hover();
  await expect(item(page, /Undo/)).toBeVisible();
  await expect(item(page, /New document/)).toHaveCount(0);
  await item(page, /Undo/).click();
  await expect(page.getByRole("menu")).toHaveCount(0);
});

test("checkbox and radio rows change without closing the menu", async ({ page }) => {
  await page.goto("/preview/menubar/choices");
  await name(page, "View").click();
  const notes = page.getByRole("menuitemcheckbox", { name: "Notes" });
  await notes.click();
  await expect(notes).toBeChecked();
  await name(page, "Text").hover();
  const wide = page.getByRole("menuitemradio", { name: "Wide" });
  await wide.click();
  await expect(wide).toBeChecked();
  await expect(page.getByRole("menuitemradio", { name: "Comfortable" })).not.toBeChecked();
});

test("a disabled menu doesn't open", async ({ page }) => {
  await page.goto("/preview/menubar/disabled");
  await expect(name(page, "Selection")).toBeDisabled();
  await name(page, "Selection").click({ force: true });
  await page.waitForTimeout(200);
  await expect(page.getByRole("menu")).toHaveCount(0);
});

for (const example of ["basic", "choices", "in-window"]) {
  test(`${example} is accessible and readable when open`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(`/preview/menubar/${example}`);
    await page.getByRole("menubar").getByRole("menuitem").first().click();
    await expect(page.getByRole("menu")).toHaveCSS("opacity", "1");
    expect((await new AxeBuilder({ page }).include("[role=menu]").analyze()).violations).toEqual([]);
    expect(await lowTextContrast(page)).toEqual([]);
  });
}
