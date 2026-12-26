import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";
import { edgeContrast } from "../contrast";

// Edges are thinner than a pixel can show, so measure them at three times the size.
test.use({ deviceScaleFactor: 3 });

test("Space, Enter and a press turn it on and off", async ({ page }) => {
  await page.goto("/preview/switch/basic");
  const control = page.getByRole("switch", { name: "Email notifications" });
  await expect(control).toBeChecked();
  await control.focus();
  await page.keyboard.press("Space");
  await expect(control).not.toBeChecked();
  await page.keyboard.press("Enter");
  await expect(control).toBeChecked();
  await page.getByText("Email notifications").click();
  await expect(control).not.toBeChecked();
  await control.click();
  await expect(control).toBeChecked();
});

test("the thumb is at opposite ends when on and off", async ({ page }) => {
  await page.goto("/preview/switch/sizes");
  for (const control of await page.getByRole("switch").all()) {
    const gaps = () =>
      control.evaluate((el) => {
        const [outer, thumb] = [el, el.firstElementChild!].map((at) => at.getBoundingClientRect());
        return [thumb!.left - outer!.left, outer!.right - thumb!.right].map(Math.round);
      });
    // As the slide ends, WebKit reports an old place for a moment. So one look has to see both ends.
    await expect.poll(async () => { const [left, right] = await gaps(); return left! > 12 && right === 3; }).toBe(true);
    await control.click();
    await expect.poll(async () => { const [left, right] = await gaps(); return left === 3 && right! > 12; }).toBe(true);
  }
});

test("has a 3:1 edge on the page and on a card, on and off", async ({ page }) => {
  for (const example of ["sizes", "settings"]) {
    // The left edge is measured, so read from the side that puts the thumb on the right.
    for (const [dir, checked] of [["ltr", true], ["rtl", false]] as const) {
      await page.goto(`/preview/switch/${example}`);
      await page.evaluate((dir) => (document.documentElement.dir = dir), dir);
      for (const control of await page.getByRole("switch").all()) {
        await control.setChecked(checked);
        expect(await edgeContrast(control), `${example}, ${dir}`).toBeGreaterThanOrEqual(3);
      }
    }
  }
});

test("can be pressed outside its edge", async ({ page }) => {
  await page.goto("/preview/switch/settings");
  const control = page.getByRole("switch", { name: "Weekly report" });
  const box = (await control.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y - 5);
  await expect(control).toBeChecked();
});

test("a Field gives it a name and a description, and the form sends its value", async ({ page }) => {
  await page.goto("/preview/switch/form");
  const control = page.getByRole("switch", { name: "Public profile" });
  await expect(control).toHaveAccessibleDescription("Your name and photo, without your email.");
  const sent = () =>
    page.locator("form").evaluate((form: HTMLFormElement) => [...new FormData(form).entries()]);
  expect(await sent()).toEqual([]);
  await control.click();
  expect(await sent()).toEqual([["public", "on"]]);
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("status")).toHaveText("Anyone can see it.");
});

test("does not move when people prefer less motion, and can't be changed when disabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/preview/switch/disabled");
  await expect(page.locator("[data-slot=switch-thumb]").first()).toHaveCSS("transition-property", "none");
  await page.getByText("Use mobile data").click({ force: true });
  await expect(page.getByRole("switch", { name: "Use mobile data" })).not.toBeChecked();
});

test("shows its state in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari has no high contrast mode.");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/switch/sizes");
  const control = page.getByRole("switch").first();
  const color = () => control.evaluate((el) => getComputedStyle(el).backgroundColor);
  const on = await color();
  await control.click();
  expect(await color()).not.toBe(on);
  await expect(control).toHaveCSS("border-top-width", "1px");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
