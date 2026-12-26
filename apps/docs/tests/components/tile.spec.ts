import { tileVariants } from "@throwbackui/react/tile";
import { expect, test } from "../test";
import { textContrast } from "../contrast";
import { expectFocusRing } from "../focus-ring";

test("is a button, a link or neither", async ({ page }) => {
  await page.goto("/preview/tile/elements");
  await page.getByRole("button", { name: "Mute", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Unmute" })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(page.getByRole("button", { name: "Mute", exact: true })).toBeVisible();

  await page.getByRole("link", { name: "User guide" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#guide$/);

  // One that only shows something doesn't look or act like a control.
  const still = page.locator("div[data-slot=tile]");
  await expect(still).toHaveCSS("cursor", "auto");
  await still.hover();
  await page.mouse.down();
  await expect(still).toHaveCSS("scale", "none");
});

test("disabled is dimmed and out of reach, as a button and as a link", async ({ page }) => {
  await page.goto("/preview/tile/disabled");
  const tiles = page.locator("[data-slot=tile]");
  await expect(tiles).toHaveCount(2);
  for (const tile of await tiles.all()) {
    await expect(tile).toHaveCSS("opacity", "0.5");
    await tile.evaluate((el) => (el as HTMLElement).focus());
    await expect(tile).not.toBeFocused();
  }
});

test("a tile in an inert preview is not dimmed", async ({ page }) => {
  await page.goto("/docs/components");
  await expect(page.locator("[inert] [data-slot=tile]").first()).toHaveCSS("opacity", "1");
});

test("shows the focus ring above the tiles around it", async ({ page }) => {
  await page.goto("/preview/tile/grid");
  for (const name of ["Garage", "Good night"]) {
    const tile = page.getByRole("button", { name });
    await expectFocusRing(tile);
    await expect(tile).toHaveCSS("z-index", "10");
  }
});

test("text is at least 4.5:1, on glass and on blue", async ({ page }) => {
  await page.goto("/preview/tile/grid");
  const measure = async (text: string) =>
    expect.soft(await textContrast(page.getByText(text)), text).toBeGreaterThanOrEqual(4.5);
  await measure("Heating");
  await measure("20° until ten");
  await measure("Kitchen");
  await measure("Good night");

  // A description takes the color of the blue tile. Gray would be too faint.
  await page.locator("[data-slot=tile]", { hasText: "Heating" }).evaluate((el, blue) => {
    el.dataset.variant = "primary";
    el.setAttribute("class", blue);
  }, tileVariants({ variant: "primary", size: "tall" }));
  await measure("20° until ten");
});

test("the highlight of a blue tile stays inside its corners", async ({ page }) => {
  await page.goto("/preview/tile/basic");
  const tile = page.locator("[data-slot=tile]");
  await tile.evaluate((el, blue) => {
    el.setAttribute("class", blue);
    return document.fonts.ready;
  }, tileVariants({ variant: "primary", size: "tall", className: "max-w-52 transition-none" }));
  await expect(tile).toHaveCSS("border-top-left-radius", "32px");
  const { x, y } = (await tile.boundingBox())!;
  // Just outside the curve of the corner
  const corner = () => page.screenshot({ clip: { x, y, width: 13, height: 6 } });
  const before = await corner();
  await page.addStyleTag({ content: "[data-slot=tile]::before { display: none !important }" });
  expect(before.equals(await corner())).toBe(true);
});

test("a long word breaks instead of leaving the tile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/preview/tile/grid");
  const tile = page.getByRole("button", { name: "Kitchen" });
  await tile.evaluate((el) => (el.textContent = "Donaudampfschifffahrtsgesellschaft"));
  const long = page.getByRole("button", { name: "Donaudampf" });
  expect(await long.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
});

test("reduced motion turns movement off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/preview/tile/elements");
  const tile = page.getByRole("button", { name: "Mute" });
  await expect(tile).toHaveCSS("transition-property", "none");
  await tile.hover();
  await page.mouse.down();
  await expect(tile).toHaveCSS("scale", "1");
});

test("a border carries the shape in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Playwright can't force colors in WebKit");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/tile/grid");
  for (const tile of await page.locator("[data-slot=tile]").all()) {
    await expect(tile).toHaveCSS("border-top-width", "1px");
    await expect(tile).toHaveCSS("background-image", "none");
  }
});
