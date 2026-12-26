import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { lowTextContrast } from "../contrast";

const item = (page: Page, name: string | RegExp) => page.getByRole("menuitem", { name });
const settled = async (page: Page) => {
  for (const menu of await page.locator("[data-slot^=dropdown-menu-][role=menu]").all()) {
    await expect(menu).toHaveCSS("opacity", "1");
  }
};

test("works by keyboard, and gives focus back", async ({ page }) => {
  await page.goto("/preview/dropdown-menu/actions");
  const trigger = page.getByRole("button", { name: "Actions for this note" });
  for (const key of ["Enter", "Space", "ArrowDown"]) {
    await trigger.focus();
    await page.keyboard.press(key);
    await expect(item(page, "Rename")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }

  await page.keyboard.press("Enter");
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
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

for (const example of ["basic", "actions", "choices", "submenu", "right-to-left"]) {
  test(`${example} is accessible and readable when open`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/preview/dropdown-menu/${example}`);
    await page.getByRole("button").click();
    await expect(page.getByRole("menu")).toHaveCSS("opacity", "1");
    expect((await new AxeBuilder({ page }).include("[role=menu]").analyze()).violations).toEqual([]);
    // The last row, which is the red one in one example
    await page.keyboard.press("End");
    expect(await lowTextContrast(page)).toEqual([]);
  });
}

for (const how of ["mouse", "keyboard"] as const) {
  test(`a link is a real link, by ${how}`, async ({ page }) => {
    await page.goto("/preview/dropdown-menu/basic");
    await page.getByRole("button", { name: "Account" }).click();
    await expect(item(page, "Billing")).toHaveAttribute("href", "#billing");
    if (how === "mouse") await item(page, "Billing").click();
    else {
      await item(page, "Billing").focus();
      await page.keyboard.press("Enter");
    }
    await expect(page).toHaveURL(/#billing$/);
    await expect(page.getByRole("menu")).toHaveCount(0);
  });
}

test("checkbox and radio rows change without closing the menu", async ({ page }) => {
  await page.goto("/preview/dropdown-menu/choices");
  await page.getByRole("button", { name: "View" }).click();
  const hidden = page.getByRole("menuitemcheckbox", { name: "Hidden files" });
  await expect(page.getByRole("menuitemcheckbox", { name: "Previews" })).toBeChecked();
  await hidden.click();
  await expect(hidden).toBeChecked();

  await expect(page.getByRole("group", { name: "Sort by" })).toBeVisible();
  const size = page.getByRole("menuitemradio", { name: "Size" });
  await size.focus();
  await page.keyboard.press("Space");
  await expect(size).toBeChecked();
  await expect(page.getByRole("menuitemradio", { name: "Name" })).not.toBeChecked();
  await expect(page.getByRole("menu")).toBeVisible();
});

test("a submenu opens and closes by keyboard", async ({ page }) => {
  await page.goto("/preview/dropdown-menu/submenu");
  await page.getByRole("button", { name: "Photo" }).focus();
  await page.keyboard.press("Enter");
  await expect(item(page, "Copy link")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowRight");
  await expect(item(page, "Family")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(item(page, "Family")).toHaveCount(0);
  await expect(item(page, "Move to")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(item(page, "Family")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Photo" })).toBeFocused();
});

test("a submenu stays open while the mouse crosses another row on the way to it", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 800 });
  await page.goto("/preview/dropdown-menu/submenu");
  await page.getByRole("button", { name: "Photo" }).click();
  await settled(page);
  const from = (await item(page, "Move to").boundingBox())!;
  await page.mouse.move(from.x + 60, from.y + 20, { steps: 4 });
  await expect(item(page, "Work")).toBeVisible();
  await settled(page);
  // The straight line to the last row of the submenu goes over Download.
  const crossed = (await item(page, "Download").boundingBox())!;
  const to = (await item(page, "Work").boundingBox())!;
  const [x, y] = [to.x + 20, to.y + 20];
  const over = from.y + 20 + ((crossed.x + crossed.width - from.x - 60) / (x - from.x - 60)) * (y - from.y - 20);
  expect(over).toBeGreaterThan(crossed.y);
  await page.mouse.move(x, y, { steps: 15 });
  await expect(item(page, "Work")).toBeFocused();
  await item(page, "Work").click();
  await expect(page.getByRole("menu")).toHaveCount(0);
});

test("a submenu stays on a phone screen", async ({ browser }) => {
  for (const width of [390, 320]) {
    const page = await browser.newPage({ hasTouch: true, viewport: { width, height: 844 } });
    await page.goto("/preview/dropdown-menu/submenu", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Photo" }).tap();
    await item(page, "Move to").tap();
    await expect(item(page, "Holiday in Porto")).toBeVisible();
    await settled(page);
    for (const menu of await page.locator("[data-slot^=dropdown-menu-][role=menu]").all()) {
      const box = (await menu.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(8);
      expect(box.x + box.width).toBeLessThanOrEqual(width - 8);
    }
    await expect(item(page, "Move to")).toBeInViewport({ ratio: 1 });
    await item(page, "Work").tap();
    await expect(page.getByRole("menu")).toHaveCount(0);
    await page.close();
  }
});

test("mirrors right to left, also for the arrow keys", async ({ page }) => {
  await page.goto("/preview/dropdown-menu/right-to-left");
  await page.getByRole("button", { name: "ملف" }).focus();
  await page.keyboard.press("Enter");
  await expect(item(page, /تعديل/)).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(item(page, "مشاركة")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(item(page, "البريد")).toBeFocused();
  await settled(page);
  const [menu, submenu] = await Promise.all(
    ["dropdown-menu-content", "dropdown-menu-sub-content"].map((slot) => page.locator(`[data-slot=${slot}]`).boundingBox()),
  );
  expect(submenu!.x + submenu!.width).toBeLessThan(menu!.x + 8);
  await page.keyboard.press("ArrowRight");
  await expect(item(page, "البريد")).toHaveCount(0);
});

test("the highlighted row is clear in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari has no high contrast mode.");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/dropdown-menu/actions");
  await page.getByRole("button").click();
  await item(page, "Delete").hover();
  await settled(page);
  const colors = (name: string) =>
    item(page, name).evaluate((el) => [getComputedStyle(el).backgroundColor, getComputedStyle(el).color]);
  const [on, off] = [await colors("Delete"), await colors("Duplicate")];
  expect(on[0]).not.toBe(off[0]);
  expect(on[1]).not.toBe(off[1]);
});
