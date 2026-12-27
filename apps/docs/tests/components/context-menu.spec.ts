import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { lowTextContrast } from "../contrast";

const area = (page: Page) => page.locator("[data-slot=context-menu-trigger]");
const menu = (page: Page) => page.locator("[data-slot=context-menu-content]");
const item = (page: Page, name: string) => page.getByRole("menuitem", { name });

test("opens next to the pointer, and works with the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 800 });
  await page.goto("/preview/context-menu/basic");
  const place = (await area(page).boundingBox())!;
  await page.mouse.click(place.x + 40, place.y + 40, { button: "right" });
  await expect(menu(page)).toHaveCSS("opacity", "1");
  const box = (await menu(page).boundingBox())!;
  expect(Math.abs(box.x - place.x - 40)).toBeLessThanOrEqual(8);
  expect(Math.abs(box.y - place.y - 40)).toBeLessThanOrEqual(8);

  await page.keyboard.press("ArrowDown");
  await expect(item(page, "Rename")).toBeFocused();
  await page.keyboard.press("End");
  await expect(item(page, "Delete")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(item(page, "Rename")).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(item(page, "Delete")).toBeFocused();
  await page.keyboard.press("Home");
  await expect(item(page, "Rename")).toBeFocused();
  await page.keyboard.press("d");
  await expect(item(page, "Duplicate")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(menu(page)).toHaveCount(0);

  await page.mouse.click(place.x + 40, place.y + 40, { button: "right" });
  await expect(menu(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu(page)).toHaveCount(0);
});

test("the row and its button have the same actions", async ({ page }) => {
  await page.goto("/preview/context-menu/list");
  const row = area(page).filter({ hasText: "Floor plan" });
  await row.getByText("Floor plan").click({ button: "right" });
  await expect(menu(page)).toHaveCSS("opacity", "1");
  await expect(row).toHaveAttribute("data-popup-open", "");
  const labels = () => page.getByRole("menuitem").allTextContents();
  const first = await labels();
  await item(page, "Unpin").click();
  await expect(page.getByRole("img", { name: "Pinned" })).toHaveCount(0);
  await expect(page.getByRole("menu")).toHaveCount(0);

  await page.getByRole("button", { name: "Actions for Floor plan" }).click();
  await expect(item(page, "Delete")).toBeVisible();
  expect((await labels())[1]).toBe(first[1]);
  await item(page, "Delete").click();
  await expect(page.getByText("Floor plan")).toHaveCount(0);
});

test("checkbox and radio rows change without closing the menu", async ({ page }) => {
  await page.goto("/preview/context-menu/choices");
  await area(page).click({ button: "right" });
  await expect(menu(page)).toHaveCSS("opacity", "1");
  await page.getByRole("menuitemcheckbox", { name: "Rulers" }).click();
  await expect(page.getByRole("menuitemcheckbox", { name: "Rulers" })).toBeChecked();
  await page.getByRole("menuitemradio", { name: "200%" }).click();
  await expect(page.getByRole("menuitemradio", { name: "200%" })).toBeChecked();
  await expect(page.getByRole("menuitemradio", { name: "100%" })).not.toBeChecked();
  await expect(menu(page)).toBeVisible();
});

test("a submenu opens and closes with the arrow keys", async ({ page }) => {
  await page.goto("/preview/context-menu/submenu");
  await area(page).click({ button: "right" });
  await expect(menu(page)).toHaveCSS("opacity", "1");
  await page.keyboard.press("End");
  await expect(item(page, "Move to")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(item(page, "Family")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(item(page, "Move to")).toBeFocused();
  await expect(item(page, "Family")).toHaveCount(0);
});

for (const example of ["basic", "list", "choices", "submenu"]) {
  test(`${example} is accessible, readable and on a phone screen`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(`/preview/context-menu/${example}`);
    await area(page).first().click({ button: "right" });
    await expect(menu(page)).toHaveCSS("opacity", "1");
    expect((await new AxeBuilder({ page }).include("[role=menu]").analyze()).violations).toEqual([]);
    expect(await lowTextContrast(page)).toEqual([]);
    const box = (await menu(page).boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(7);
    expect(box.x + box.width).toBeLessThanOrEqual(313);
  });
}

test("focus moves to the next row when one is deleted", async ({ page }) => {
  await page.goto("/preview/context-menu/list");
  for (const [file, next] of [["Budget 2027", "Floor plan"], ["Meeting notes", "Floor plan"]] as const) {
    await page.getByRole("button", { name: `Actions for ${file}` }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("menuitem", { name: "Pin" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("menu")).toBeHidden();
    await expect(page.getByRole("button", { name: `Actions for ${next}` })).toBeFocused();
  }
});
