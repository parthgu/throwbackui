import { expect, test } from "../test";
import { textContrast } from "../contrast";
import { expectFocusRing } from "../focus-ring";

test("loading ignores clicks and keeps focus", async ({ page }) => {
  await page.goto("/preview/button/loading");
  const button = page.getByRole("button", { name: "Download" });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-busy", "true");
  await expect(button).toHaveAttribute("aria-disabled", "true");
  await expect(button).toBeFocused();
  await expect(button.locator("[data-slot=button-spinner]")).toBeVisible();
  await expect(button.locator("svg:visible")).toHaveCount(1);
  await expect(button).not.toHaveAttribute("aria-busy", "true", { timeout: 4000 });
  await expect(button).toBeFocused();
  await page.keyboard.press("Space");
  await expect(button).toHaveAttribute("aria-busy", "true");
});

test("disabled is dimmed and can't be focused", async ({ page }) => {
  await page.goto("/preview/button/disabled");
  const button = page.getByRole("button", { name: "Save changes" });
  await expect(button).toBeDisabled();
  await expect(button).toHaveCSS("opacity", "0.5");
  await button.evaluate((el) => el.focus());
  await expect(button).not.toBeFocused();
});

test("a link that looks like a button is still a link", async ({ page }) => {
  await page.goto("/preview/button/as-link");
  await expectFocusRing(page.getByRole("link", { name: "Read the docs" }));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/docs$/);
});

test("every variant shows the focus ring and has readable text", async ({ page }) => {
  await page.goto("/preview/button/variants");
  const buttons = page.locator("main").getByRole("button");
  await expect(buttons).toHaveCount(6);
  for (const button of await buttons.all()) {
    await expectFocusRing(button);
    const name = (await button.textContent())!;
    expect.soft(await textContrast(button), name).toBeGreaterThanOrEqual(4.5);
    await button.hover();
    expect.soft(await textContrast(button), `${name}, under the pointer`).toBeGreaterThanOrEqual(4.5);
  }
});

for (const color of ["blue", "red"]) {
  test(`${color} has readable text at every size, also under the pointer and pressed`, async ({ page }) => {
    await page.goto("/preview/button/sizes");
    const buttons = page.locator("main").getByRole("button").filter({ hasText: /\S/ });
    await expect(buttons).toHaveCount(4);
    for (const button of await buttons.all()) {
      // Half a pixel moves the text to a lighter part of the gradient.
      await button.evaluate((el, color) => {
        el.classList.remove("tb-gel-silver");
        if (color === "red") el.classList.add("tb-gel-red");
        el.style.cssText = "position: relative; top: 0.5px";
      }, color);
      const name = (await button.textContent())!;
      expect.soft(await textContrast(button), name).toBeGreaterThanOrEqual(4.5);
      await button.hover();
      expect.soft(await textContrast(button), `${name}, under the pointer`).toBeGreaterThanOrEqual(4.5);
      await page.mouse.down();
      expect.soft(await textContrast(button), `${name}, pressed`).toBeGreaterThanOrEqual(4.5);
      await page.mouse.up();
    }
  });
}

test("reduced motion turns movement off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/preview/button/basic");
  await expect(page.locator("main").getByRole("button")).toHaveCSS("transition-property", "none");
});

test("a border carries every shape in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Playwright can't force colors in WebKit");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/button/variants");
  for (const button of await page.locator("main").getByRole("button").all()) {
    await expect(button).toHaveCSS("border-top-width", "1px");
    await expect(button).not.toHaveCSS("border-top-color", /rgba/);
    await expect(button).toHaveCSS("background-image", "none");
  }
});
