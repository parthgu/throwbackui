import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { edgeContrast, lowTextContrast } from "../contrast";
import { openEarly } from "../early";

const field = (page: Page) => page.getByRole("combobox");
const highlighted = (page: Page) => page.locator("[role=option][data-highlighted]");

test("the first item is highlighted, also after typing", async ({ page }) => {
  await page.goto("/preview/command/basic");
  await field(page).focus();
  await expect(highlighted(page)).toHaveText(/New document/);
  await page.keyboard.press("ArrowDown");
  await expect(highlighted(page)).toHaveText(/New event/);
  const id = await highlighted(page).getAttribute("id");
  await expect(field(page)).toHaveAttribute("aria-activedescendant", id!);
  await expect(field(page)).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(highlighted(page)).toHaveText(/New document/);
  await page.keyboard.type("people");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(highlighted(page)).toHaveText("Team");
  await page.keyboard.press("Enter");
  await expect(page.getByText("You chose Team.")).toBeVisible();
  await field(page).fill("");
  await expect(page.getByRole("option")).toHaveCount(5);
  await expect(highlighted(page)).toHaveCount(1);
});

test("groups without a match are hidden, and an empty list says so", async ({ page }) => {
  await page.goto("/preview/command/basic");
  await field(page).fill("sett");
  await expect(page.getByText("Create", { exact: true })).toBeHidden();
  await expect(page.getByText("Go to", { exact: true })).toBeVisible();
  await field(page).fill("zzz");
  await expect(page.getByRole("status").filter({ hasText: "No commands found." })).toBeVisible();
  await expect(page.getByText("Go to", { exact: true })).toBeHidden();
  expect((await new AxeBuilder({ page }).include("[data-slot=command]").analyze()).violations).toEqual([]);
});

test("the mouse highlights and chooses", async ({ page }) => {
  await page.goto("/preview/command/basic");
  await page.getByRole("option", { name: "Team" }).hover();
  await page.getByRole("option", { name: "Settings" }).hover();
  await expect(highlighted(page)).toHaveText("Settings");
  await page.getByRole("option", { name: "Settings" }).click();
  await expect(page.getByText("You chose Settings.")).toBeVisible();
});

test("opens from the shortcut, and closes with Escape and after a choice", async ({ page }) => {
  await page.goto("/preview/command/dialog");
  const dialog = page.getByRole("dialog", { name: "Search" });
  await page.keyboard.press("Control+k");
  await expect(field(page)).toBeFocused();
  await page.keyboard.type("dark");
  await expect(highlighted(page)).toHaveText("Switch to dark mode");
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "Search" }).click();
  await expect(field(page)).toHaveValue("");
  await expect(page.getByRole("option")).toHaveCount(5);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("button", { name: "Search" })).toBeFocused();
});

test("the dialog keeps its place while the list gets shorter", async ({ page }) => {
  await page.goto("/preview/command/dialog");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page.getByRole("dialog")).toHaveCSS("opacity", "1");
  const before = (await field(page).boundingBox())!;
  await field(page).fill("zzz");
  expect((await field(page).boundingBox())!.y).toBe(before.y);
});

test("scrolls to the highlighted item, and finds names without their accents", async ({ page }) => {
  await page.goto("/preview/command/scrolling");
  await field(page).focus();
  for (let i = 0; i < 12; i++) await page.keyboard.press("ArrowDown");
  await expect(highlighted(page)).toHaveText("Manila");
  await expect(highlighted(page)).toBeInViewport({ ratio: 1 });
  await field(page).fill("malmo");
  await expect(page.getByRole("option")).toHaveText(["Malmö"]);
});

test("text typed before the page is ready filters the list", async ({ page }) => {
  const ready = await openEarly(page, "/preview/command/basic");
  await field(page).fill("team");
  await ready();
  await expect(field(page)).toHaveValue("team");
  await expect(page.getByRole("option")).toHaveCount(1);
});

for (const example of ["basic", "dialog", "checked", "scrolling"]) {
  test(`${example} is accessible, readable and has a clear edge`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(`/preview/command/${example}`);
    if (example === "dialog") {
      await page.getByRole("button", { name: "Search" }).click();
      await expect(page.getByRole("dialog")).toHaveCSS("opacity", "1");
    }
    expect((await new AxeBuilder({ page }).include("[data-slot=command]").analyze()).violations).toEqual([]);
    if (example !== "scrolling") expect(await lowTextContrast(page)).toEqual([]);
    if (example !== "dialog") {
      expect(await edgeContrast(page.locator("[data-slot=input-group]"))).toBeGreaterThanOrEqual(3);
    }
  });
}

test("a checked item says so to screen readers", async ({ page }) => {
  await page.goto("/preview/command/scrolling");
  await expect(page.getByRole("option", { name: "Lisbon" })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByRole("option", { name: "Athens" })).toHaveAttribute("aria-checked", "false");
});
