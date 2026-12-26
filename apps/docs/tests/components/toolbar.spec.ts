import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";

test("one stop, and the arrow keys reach toggles and buttons, also a disabled one", async ({ page }) => {
  await page.goto("/preview/toolbar/basic");
  const item = (name: string) => page.getByRole("button", { name });
  await item("Bold").focus();
  for (const [key, name] of [
    ["ArrowRight", "Italic"],
    ["ArrowLeft", "Bold"],
    ["ArrowLeft", "Redo"],
    ["ArrowLeft", "Undo"],
    ["ArrowRight", "Redo"],
    ["ArrowRight", "Bold"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(item(name), key).toBeFocused();
  }
  await page.keyboard.press("Space");
  await expect(item("Bold")).toHaveAttribute("aria-pressed", "false");
  await expect(item("Redo")).toHaveAttribute("aria-disabled", "true");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("toolbar").locator(":focus")).toHaveCount(0);
});

test("the up and down keys move through a vertical toolbar", async ({ page }) => {
  await page.goto("/preview/toolbar/vertical");
  await page.getByRole("button", { name: "Select" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("button", { name: "Rectangle" })).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowUp");
  await expect(page.getByRole("button", { name: "Zoom out" })).toBeFocused();
});

test("a select, a menu and a toggle work inside it", async ({ page }) => {
  await page.goto("/preview/toolbar/menu");
  const select = page.getByRole("combobox", { name: "Paragraph style" });
  await select.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("button", { name: "Insert" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menu")).toHaveCSS("opacity", "1");
  expect((await new AxeBuilder({ page }).exclude("[data-base-ui-focus-guard]").disableRules("region").analyze()).violations).toEqual([]);
  await page.getByRole("menuitem", { name: "Picture" }).click();
  await expect(page.getByRole("status")).toHaveText("Added: Picture");
  await expect(page.getByRole("button", { name: "Insert" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Pin the note" })).toHaveAttribute("aria-pressed", "true");

  await select.click();
  await page.getByRole("option", { name: "Quote" }).click();
  await expect(select).toHaveText("Quote");
});

test("the input takes text, and wraps to a full line on a phone", async ({ page }) => {
  await page.goto("/preview/toolbar/search");
  const input = page.getByRole("searchbox", { name: "Search files" });
  await input.fill("plan");
  await expect(input).toHaveValue("plan");
  await page.setViewportSize({ width: 360, height: 700 });
  const [bar, field] = [(await page.getByRole("toolbar").boundingBox())!, (await input.boundingBox())!];
  expect(field.width).toBeCloseTo(bar.width - 10, 0);
});
