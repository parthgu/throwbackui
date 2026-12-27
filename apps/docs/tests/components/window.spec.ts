import { expect, test } from "../test";
import { expectFocusRing } from "../focus-ring";

test("the dots are only decoration, unless they have a handler", async ({ page }) => {
  await page.goto("/preview/window/basic");
  await expect(page.locator("[data-slot=window] button")).toHaveCount(0);
  await expect(page.locator("[data-slot=window-controls] > [aria-hidden=true]")).toHaveCount(3);

  await page.goto("/preview/window/closable");
  await expect(page.getByRole("button")).toHaveCount(2);
  for (const button of await page.getByRole("button").all()) {
    const { width, height } = (await button.boundingBox())!;
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
    await expectFocusRing(button);
  }
});

test("minimizes and closes with the keyboard", async ({ page }) => {
  await page.goto("/preview/window/closable");
  const text = page.getByText("Drag a file onto the page");
  await page.getByRole("button", { name: "Hide the text" }).focus();
  await page.keyboard.press("Enter");
  await expect(text).toBeHidden();
  await page.getByRole("button", { name: "Show the text" }).press("Space");
  await expect(text).toBeVisible();
  await page.getByRole("button", { name: "Close" }).press("Enter");
  await expect(page.getByRole("region", { name: "Tips" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open the tips" })).toBeFocused();
});

test("the title stays in the middle, and a long one is cut off", async ({ page }) => {
  await page.goto("/preview/window/basic");
  const middle = async (selector: string) => {
    const { x, width } = (await page.locator(selector).boundingBox())!;
    return x + width / 2;
  };
  const title = page.locator("[data-slot=window-title]");
  expect(await middle("[data-slot=window-title]")).toBeCloseTo(await middle("[data-slot=window]"), 0);
  await title.evaluate((el) => (el.textContent = "A very long title that never fits in a window as narrow as this one"));
  const dots = (await page.locator("[data-slot=window-controls]").boundingBox())!;
  const [box, frame] = [(await title.boundingBox())!, (await page.locator("[data-slot=window]").boundingBox())!];
  expect(box.x).toBeGreaterThanOrEqual(dots.x + dots.width);
  expect(box.x + box.width).toBeLessThanOrEqual(frame.x + frame.width - 10);
});

test("with text at 200% on a phone, the title ends in dots and the bar grows with its badge", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto("/preview/window/flat");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  const heading = page.getByRole("heading", { name: "Database" });
  await expect(heading).toHaveCSS("text-overflow", "ellipsis");
  const [bar, badge] = [
    (await page.locator("[data-slot=window-title-bar]").boundingBox())!,
    (await page.locator("[data-slot=badge]").boundingBox())!,
  ];
  expect(badge.y - bar.y).toBeGreaterThanOrEqual(5);
});

test("the flat variant has no gradient and no shadow", async ({ page }) => {
  await page.goto("/preview/window/flat");
  await expect(page.locator("[data-slot=window]")).toHaveCSS("box-shadow", /^none$|^(rgba\(0, 0, 0, 0\) 0px 0px 0px 0px(, )?)+$/);
  await expect(page.locator("[data-slot=window-title-bar]")).toHaveCSS("background-image", "none");
});

test("borders carry the shapes in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Only Chromium can turn this mode on.");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/window/basic");
  await expect(page.locator("[data-slot=window]")).toHaveCSS("border-top-width", "1px");
  await expect(page.locator("[data-slot=window-title-bar]")).toHaveCSS("border-bottom-width", "1px");
});

test("focus follows a window that is closed and opened again", async ({ page }) => {
  await page.goto("/preview/window/closable");
  await page.getByRole("button", { name: "Close" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Open the tips" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("region", { name: "Tips" })).toBeFocused();
});
