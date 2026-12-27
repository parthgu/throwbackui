import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { edgeContrast, lowTextContrast } from "../contrast";
import { openEarly } from "../early";
import { expectFocusRing } from "../focus-ring";

const field = (page: Page) => page.getByRole("combobox");
const options = (page: Page) => page.getByRole("option");
const highlighted = (page: Page) => page.locator("[role=option][data-highlighted]");
const popup = (page: Page) => page.locator("[data-slot=combobox-content]");

test("filters while typing and picks with the keyboard", async ({ page }) => {
  await page.goto("/preview/combobox/basic");
  await field(page).focus();
  await page.keyboard.type("an");
  await expect(options(page)).toHaveText(["Argentina", "Canada", "France", "Japan"].filter((name) => /an/i.test(name)));
  await page.keyboard.press("ArrowDown");
  await expect(highlighted(page)).toHaveText("Canada");
  await page.keyboard.press("ArrowDown");
  await expect(highlighted(page)).toHaveText("France");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter");
  await expect(field(page)).toHaveValue("Canada");
  await expect(popup(page)).toHaveCount(0);
  await expect(field(page)).toBeFocused();

  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("option", { name: "Canada" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Escape");
  await expect(popup(page)).toHaveCount(0);
  await expect(field(page)).toHaveValue("Canada");
  await page.keyboard.press("Escape");
  await expect(field(page)).toHaveValue("");
});

test("text that isn't in the list doesn't stay", async ({ page }) => {
  await page.goto("/preview/combobox/basic");
  await field(page).focus();
  await page.keyboard.type("zzz");
  await expect(page.getByText("No countries found.")).toBeVisible();
  await page.mouse.click(5, 500);
  await expect(popup(page)).toHaveCount(0);
  await expect(field(page)).toHaveValue("");
});

test("the list is as wide as the input, and its button opens it", async ({ page }) => {
  await page.goto("/preview/combobox/basic");
  await page.getByRole("button", { name: "Show options" }).click();
  await expect(popup(page)).toHaveCSS("opacity", "1");
  const [list, input] = await Promise.all([popup(page).boundingBox(), page.locator("[data-slot=input-group]").boundingBox()]);
  expect(Math.abs(list!.width - input!.width)).toBeLessThanOrEqual(1);
  expect(Math.abs(list!.x - input!.x)).toBeLessThanOrEqual(1);
});

test("a form asks for a value and sends it", async ({ page }) => {
  await page.goto("/preview/combobox/form");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("Pick a city from the list.")).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Time zone" })).toBeFocused();
  await expect(field(page)).toHaveAttribute("aria-invalid", "true");
  await page.mouse.move(5, 5);
  expect(await lowTextContrast(page)).toEqual([]);

  await page.keyboard.type("bogota");
  await options(page).click();
  await expect(page.getByText("Pick a city from the list.")).toHaveCount(0);
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("Saved America/Bogota.")).toBeVisible();
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(field(page)).toHaveValue("");
  await expect(page.getByRole("button", { name: "Clear" })).toHaveCount(0);
});

test("several values are chips, which the keyboard can reach and remove", async ({ page }) => {
  await page.goto("/preview/combobox/multiple");
  const chips = page.locator("[data-slot=combobox-chip]");
  await expect(chips).toHaveText(["Baking", "Hiking"]);
  await page.getByRole("combobox", { name: "Interests" }).focus();
  await page.keyboard.type("pot");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(chips).toHaveText(["Baking", "Hiking", "Pottery"]);
  await expect(field(page)).toHaveValue("");
  await expect(popup(page)).toHaveCount(0);

  await page.keyboard.press("ArrowLeft");
  await expect(chips.nth(2)).toBeFocused();
  await expectFocusRing(chips.nth(2));
  await page.keyboard.press("ArrowLeft");
  await expect(chips.nth(1)).toBeFocused();
  await page.keyboard.press("Delete");
  await expect(chips).toHaveText(["Baking", "Pottery"]);
  await field(page).focus();
  await page.keyboard.press("Backspace");
  await expect(chips).toHaveText(["Baking"]);
  await chips.getByLabel("Remove").click();
  await expect(chips).toHaveCount(0);
  await expect(field(page)).toHaveAttribute("placeholder", "Pick a few");
});

test("chips wrap inside the box, and the list follows it", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/preview/combobox/multiple");
  await field(page).click();
  for (const name of ["Photography", "Gardening", "Pottery"]) await options(page).filter({ hasText: name }).click();
  const box = page.locator("[data-slot=combobox-chips]");
  expect((await box.boundingBox())!.height).toBeGreaterThan(70);
  expect(await box.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  // Above or below it, wherever there is more room.
  await expect
    .poll(async () => {
      const [list, field] = [(await popup(page).boundingBox())!, (await box.boundingBox())!];
      return Math.max(list.y - field.y - field.height, field.y - list.y - list.height);
    })
    .toBeGreaterThanOrEqual(5);
});

test("groups without a match are hidden", async ({ page }) => {
  await page.goto("/preview/combobox/groups");
  await field(page).fill("sales");
  await expect(options(page)).toHaveText(["Sales"]);
  await expect(page.getByRole("group", { name: "Business" })).toBeVisible();
  await expect(page.getByText("Product", { exact: true })).toHaveCount(0);
});

test("on a button, focus goes to the search and back", async ({ page }) => {
  await page.goto("/preview/combobox/button");
  const owner = page.getByRole("combobox", { name: "Owner" });
  await owner.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("combobox", { name: "Search" })).toBeFocused();
  await page.keyboard.type("mir");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(popup(page)).toHaveCount(0);
  await expect(owner).toHaveText("Mira Santos");
  await expect(owner).toBeFocused();
});

test("text typed before the page is ready stays", async ({ page }) => {
  const ready = await openEarly(page, "/preview/combobox/basic");
  // The arrow is a combobox too until React knows that there is an input.
  const country = page.getByRole("combobox", { name: "Country" });
  await country.fill("por");
  await ready();
  await expect(country).toHaveValue("por");
});

for (const example of ["basic", "form", "multiple", "groups", "button"]) {
  test(`${example} is accessible and readable when open`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(`/preview/combobox/${example}`);
    const box = page.locator("[data-slot=input-group], [data-slot=combobox-chips], button[data-slot=combobox-trigger]").first();
    expect(await edgeContrast(box)).toBeGreaterThanOrEqual(3);
    await field(page).click();
    await expect(popup(page)).toHaveCSS("opacity", "1");
    expect((await new AxeBuilder({ page }).include("[role=combobox]").include("[data-slot=combobox-content]").analyze()).violations).toEqual([]);
    if (example !== "basic") expect(await lowTextContrast(page)).toEqual([]);
  });
}

test("in a Field, the button that opens the list keeps its own name", async ({ page }) => {
  await page.goto("/preview/combobox/form");
  await expect(page.getByRole("combobox", { name: "Time zone" })).toBeVisible();
  await expect(page.locator("[data-slot=combobox-trigger]")).toHaveAccessibleName("Show options");
});
