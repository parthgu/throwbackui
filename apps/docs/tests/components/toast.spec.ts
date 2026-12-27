import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { lowTextContrast } from "../contrast";

const tabKey = (browser: string) => (browser === "webkit" ? "Alt+Tab" : "Tab");
const toasts = (page: Page) => page.locator("[data-slot=toast]");
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const settled = (page: Page) =>
  page.evaluate(() => Promise.allSettled(document.getAnimations().map((animation) => animation.finished)));

test("several examples on one page show each toast once", async ({ page }) => {
  await page.goto("/docs/components/toast");
  await button(page, "Invite Mira").click();
  await expect(toasts(page)).toHaveCount(1);
  await button(page, "Info").click();
  await expect(toasts(page)).toHaveCount(2);
  await expect(page.getByRole("region", { name: "Notifications" })).toHaveCount(1);
});

test("every type is accessible and readable", async ({ page }) => {
  await page.goto("/preview/toast/types");
  for (const type of ["Plain", "Success", "Info", "Warning", "Error"]) {
    await button(page, type).click();
    await settled(page);
    expect(await lowTextContrast(page), type).toEqual([]);
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  // At most three at a time
  await expect(page.locator("[data-slot=toast]:not([data-limited])")).toHaveCount(3);
});

test("F6 goes to the toasts and back, and Escape closes one", async ({ page, browserName }) => {
  await page.goto("/preview/toast/types");
  await button(page, "Success").click();
  await button(page, "Error").focus();
  await page.keyboard.press("Enter");
  await expect(toasts(page)).toHaveCount(2);

  await page.keyboard.press("F6");
  await expect(page.getByRole("region", { name: "Notifications" })).toBeFocused();
  await expect(toasts(page).first()).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("F6");
  await expect(button(page, "Error")).toBeFocused();

  await page.keyboard.press("F6");
  await page.keyboard.press(tabKey(browserName));
  const error = page.getByRole("dialog", { name: "Couldn't save your changes" });
  await expect(error).toBeFocused();
  await page.keyboard.press(tabKey(browserName));
  await expect(error.getByRole("button", { name: "Close toast" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(error).toHaveCount(0);
  await expect(page.getByRole("dialog", { name: "Changes saved" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toasts(page)).toHaveCount(0);
  await expect(button(page, "Error")).toBeFocused();
});

test("goes away by itself, but not while someone reads it", async ({ page, browserName }) => {
  await page.clock.install();
  await page.goto("/preview/toast/basic");
  await button(page, "Invite Mira").click();
  await expect(toasts(page)).toBeVisible();
  await toasts(page).hover();
  await page.clock.runFor(20_000);
  await expect(toasts(page)).toHaveCount(1);

  await page.mouse.move(5, 5);
  await page.keyboard.press("F6");
  await page.keyboard.press(tabKey(browserName));
  await expect(toasts(page)).toBeFocused();
  await page.clock.runFor(20_000);
  await expect(toasts(page)).toHaveCount(1);

  await page.keyboard.press("F6");
  await page.clock.runFor(6000);
  await expect(toasts(page)).toHaveCount(0);
});

test("a loading toast turns into success or failure", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.goto("/preview/toast/promise");
  await button(page, "Upload a photo").click();
  await expect(toasts(page)).toContainText("Uploading the photo…");
  await expect(toasts(page)).toHaveAttribute("data-type", "loading");
  await expect(toasts(page)).toContainText("holiday.jpg is uploaded");
  await expect(toasts(page)).toHaveAttribute("data-type", "success");
  await expect(toasts(page)).toHaveCount(1);

  await button(page, "Upload while offline").click();
  await expect(toasts(page).first()).toContainText("The upload stopped");
  await expect(toasts(page).first()).toHaveAttribute("data-type", "error");
  expect(errors).toEqual([]);
});

test("Undo takes the action back and closes the toast", async ({ page }) => {
  await page.goto("/preview/toast/undo");
  await button(page, "Archive message").click();
  await expect(button(page, "Move to inbox")).toBeVisible();
  await button(page, "Undo").click();
  await expect(toasts(page)).toHaveCount(0);
  await expect(button(page, "Archive message")).toBeEnabled();
});

test("can be swiped away in any direction, but not by a small move", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/preview/toast/basic");
  for (const [x, y] of [[0, -70], [120, 0], [-120, 0], [0, 90]] as const) {
    await button(page, "Invite Mira").click();
    await expect(toasts(page)).toHaveCount(1);
    await settled(page);
    const box = (await toasts(page).boundingBox())!;
    const drag = async (dx: number, dy: number) => {
      await page.mouse.move(box.x + 180, box.y + 60);
      await page.mouse.down();
      await page.mouse.move(box.x + 180 + dx, box.y + 60 + dy, { steps: 8 });
      await page.mouse.up();
    };
    await drag(x / 8, y / 8);
    await settled(page);
    expect((await toasts(page).boundingBox())!.x).toBeCloseTo(box.x, 0);
    await drag(x, y);
    await expect(toasts(page)).toHaveCount(0);
  }
});

test("along the top on a phone, in the corner on a wide screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/preview/toast/types");
  await button(page, "Info").click();
  await settled(page);
  let box = (await toasts(page).boundingBox())!;
  expect([box.x, box.y, box.width]).toEqual([16, 16, 358]);

  await page.setViewportSize({ width: 1440, height: 900 });
  await settled(page);
  box = (await toasts(page).boundingBox())!;
  expect(box.x + box.width).toBe(1440 - 24);
  expect(box.y + box.height).toBeCloseTo(900 - 24, 0);
});

test("shows over an open dialog, for eyes, screen readers, mouse and keyboard", async ({ page }) => {
  await page.goto("/preview/toast/over-dialog");
  await button(page, "Invite people").click();
  const dialog = page.getByRole("dialog", { name: "Invite people" });
  await button(page, "Copy link").click();
  // getByRole leaves out anything that is hidden from screen readers.
  const toast = page.getByRole("dialog", { name: "Link copied" });
  await expect(toast).toBeVisible();
  expect(await page.locator("[data-slot=toast-viewport]").evaluate((el) => !el.closest("[aria-hidden=true], [inert]"))).toBe(true);
  await toast.hover(); // Keeps it open
  expect((await new AxeBuilder({ page }).include("[data-slot=toast-viewport]").analyze()).violations).toEqual([]);

  await toast.getByRole("button", { name: "Close toast" }).click();
  await expect(toast).toHaveCount(0);
  await expect(dialog).toBeVisible();

  await button(page, "Copy link").focus();
  await page.keyboard.press("Enter");
  await expect(toast).toBeVisible();
  await page.keyboard.press("F6");
  await expect(page.getByRole("region", { name: "Notifications" })).toBeFocused();
  await page.keyboard.press("F6");
  await expect(button(page, "Copy link")).toBeFocused();
  // Escape on a toast is only for the toast.
  await page.keyboard.press("F6");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeVisible();
  await toast.focus();
  await page.keyboard.press("Escape");
  await expect(toast).toHaveCount(0);
  await expect(dialog).toBeVisible();
  await button(page, "Copy link").focus();
  await page.keyboard.press("Enter");
  await expect(toast).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(toast).toBeVisible();
});

for (const key of ["Enter", "Escape"]) {
  test(`${key} in the last toast gives the focus back to someone who came with Tab`, async ({ page, browserName }) => {
    test.skip(browserName === "webkit", "Safari only tabs to buttons when a system setting is on.");
    await page.goto("/preview/toast/undo");
    const archive = page.locator("main [data-slot=button]");
    await archive.focus();
    await page.keyboard.press("Enter");
    const toast = page.locator("[data-slot=toast]");
    await expect(toast).toBeVisible();
    const undo = button(page, "Undo");
    for (let i = 0; i < 4 && !(await undo.evaluate((el) => el === document.activeElement)); i++) {
      await page.keyboard.press("Tab");
    }
    await expect(undo).toBeFocused();
    await page.keyboard.press(key);
    await expect(toast).toHaveCount(0);
    await expect(archive).toBeFocused();
  });
}

test("a toast without a title is named by its description", async ({ page }) => {
  await page.goto("/preview/toast/promise");
  await page.locator("main [data-slot=button]").first().click();
  await expect(page.getByRole("dialog", { name: "Uploading the photo…" })).toBeVisible();
});
