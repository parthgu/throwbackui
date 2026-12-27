import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { lowTextContrast } from "../contrast";

const phone = { width: 390, height: 844 };
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const box = async (page: Page, nth = 0) => (await page.locator("[data-slot=drawer-popup]").nth(nth).boundingBox())!;
const handle = (page: Page) => page.locator("[data-slot=drawer-swipe-handle]");

/** Waits until it has stopped moving. */
async function settled(page: Page) {
  let last = "";
  await expect
    .poll(async () => {
      const now = JSON.stringify(await Promise.all((await page.locator("[data-slot=drawer-popup]").all()).map((el) => el.boundingBox())));
      const same = now === last;
      last = now;
      return same;
    }, { intervals: [100] })
    .toBe(true);
}

async function drag(page: Page, distance: number) {
  const from = (await handle(page).boundingBox())!;
  const [x, y] = [from.x + from.width / 2, from.y + from.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + distance / 2, { steps: 5 });
  await page.mouse.move(x, y + distance, { steps: 5 });
  // Without a pause it counts as a flick.
  await page.waitForTimeout(150);
  await page.mouse.up();
}

test("focus goes in and comes back", async ({ page }) => {
  await page.goto("/preview/drawer/form");
  await button(page, "Edit contact").focus();
  await page.keyboard.press("Enter");
  const drawer = page.getByRole("dialog", { name: "Edit contact" });
  await expect(drawer).toHaveAccessibleDescription("Changes are shared with your team.");
  await expect(drawer.getByRole("textbox", { name: "Name" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(button(page, "Edit contact")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(drawer.getByRole("textbox", { name: "Name" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(drawer).toBeHidden();
});

test("opens from every side, up to the edge of the screen", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto("/preview/drawer/sides");
  for (const side of ["Top", "Right", "Bottom", "Left"]) {
    await button(page, side).click();
    await settled(page);
    const { x, y, width, height } = await box(page);
    const near = (a: number, b: number) => expect(Math.abs(a - b), side).toBeLessThanOrEqual(1);
    if (side !== "Right") near(x, 0);
    if (side !== "Bottom") near(y, 0);
    if (side !== "Left") near(x + width, phone.width);
    if (side !== "Top") near(y + height, phone.height);
    await button(page, "Close").click();
    await expect(page.getByRole("dialog")).toBeHidden();
  }
});

test("dragging the handle closes it, and a short drag doesn't", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto("/preview/drawer/basic");
  await button(page, "Delivery details").click();
  await settled(page);
  const before = await box(page);
  await drag(page, 30);
  await settled(page);
  expect(Math.abs((await box(page)).y - before.y)).toBeLessThanOrEqual(1);
  await drag(page, 220);
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(button(page, "Delivery details")).toBeFocused();
});

test("a press outside closes it", async ({ page }) => {
  await page.goto("/preview/drawer/basic");
  await button(page, "Delivery details").click();
  await settled(page);
  await page.mouse.click(20, 20);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("long content scrolls between the title and the buttons", async ({ page }) => {
  for (const size of [phone, { width: 320, height: 568 }]) {
    await page.setViewportSize(size);
    await page.goto("/preview/drawer/scrolling");
    await button(page, "Show all stops").click();
    await settled(page);
    expect((await box(page)).y).toBeGreaterThanOrEqual(47);
    const content = page.locator("[data-slot=drawer-content]");
    const fixed = [page.getByRole("heading", { name: "Bus 14 to the airport" }), button(page, "Close")];
    const places = () => Promise.all(fixed.map((part) => part.boundingBox()));
    const before = await places();
    for (const part of fixed) await expect(part).toBeInViewport({ ratio: 1 });
    await content.evaluate((el) => el.scrollTo(0, el.scrollHeight));
    await expect(page.getByRole("listitem").last()).toBeInViewport({ ratio: 1 });
    expect(await places()).toEqual(before);
    expect(await content.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  }
});

test("stops at its snap points", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto("/preview/drawer/snap-points");
  await button(page, "Places nearby").click();
  await settled(page);
  expect(Math.abs((await box(page)).y - (phone.height - 320))).toBeLessThanOrEqual(1);
  await drag(page, -350);
  await settled(page);
  expect((await box(page)).y).toBeLessThanOrEqual(49);
  await expect(page.getByRole("dialog")).toBeVisible();
  await button(page, "Close").click();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("a nested drawer opens in front, and Escape closes one at a time", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto("/preview/drawer/nested");
  await button(page, "Your cart").click();
  await settled(page);
  await button(page, "Choose delivery").click();
  const front = page.getByRole("dialog", { name: "Delivery" });
  await expect(front).toBeVisible();
  await settled(page);
  const [behind, before] = [await box(page, 0), await box(page, 1)];
  expect(behind.y).toBeLessThan(before.y - 8);
  expect(behind.width).toBeLessThan(before.width);
  await page.keyboard.press("Escape");
  await expect(front).toBeHidden();
  await expect(page.getByRole("dialog", { name: "Your cart" })).toBeVisible();
  await expect(button(page, "Choose delivery")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("focus starts on the panel after a tap, so the keyboard stays closed", async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: phone });
  await page.goto("/preview/drawer/form", { waitUntil: "networkidle" });
  await button(page, "Edit contact").tap();
  await expect(page.getByRole("dialog")).toBeFocused();
  await page.close();
});

for (const example of ["basic", "form", "scrolling", "snap-points", "nested"]) {
  test(`${example} is accessible and readable when open`, async ({ page }) => {
    await page.setViewportSize(phone);
    await page.goto(`/preview/drawer/${example}`);
    await page.locator("[data-slot=drawer-trigger]").click();
    await settled(page);
    expect((await new AxeBuilder({ page }).include("[role=dialog]").analyze()).violations).toEqual([]);
    if (!["scrolling", "snap-points"].includes(example)) expect(await lowTextContrast(page)).toEqual([]);
  });
}

test("everything can be scrolled into view at a snap point, without dragging", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 750 });
  await page.goto("/preview/drawer/snap-points");
  await button(page, "Places nearby").focus();
  await page.keyboard.press("Enter");
  await settled(page);
  const close = page.locator("[data-slot=drawer-close]");
  await expect(close).toBeInViewport({ ratio: 1 });
  await page.locator("[data-slot=drawer-content]").evaluate((el) => el.scrollTo(0, 0));
  await expect(close).not.toBeInViewport();
  await page.locator("[data-slot=drawer-content]").evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(page.getByText("Library Café")).toBeInViewport({ ratio: 1 });
  await expect(close).toBeInViewport({ ratio: 1 });
});

test("the keyboard scrolls a long text from where focus starts", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 500 });
  await page.goto("/preview/drawer/scrolling");
  await page.locator("[data-slot=drawer-trigger]").focus();
  await page.keyboard.press("Enter");
  const content = page.locator("[data-slot=drawer-content]");
  await expect(content).toBeFocused();
  await settled(page);
  expect(await content.evaluate((el) => el.scrollTop)).toBe(0);
  await page.keyboard.press("PageDown");
  await expect.poll(() => content.evaluate((el) => el.scrollTop)).toBeGreaterThan(100);
});
