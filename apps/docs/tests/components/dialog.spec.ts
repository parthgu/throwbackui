import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { lowTextContrast } from "../contrast";

const phone = { width: 390, height: 844 };
const tabKey = (browser: string) => (browser === "webkit" ? "Alt+Tab" : "Tab");
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const settled = (page: Page) =>
  expect(page.locator("[data-slot=dialog-content]")).toHaveCSS("opacity", "1");

test("focus goes in, stays in and comes back", async ({ page, browserName }) => {
  await page.goto("/preview/dialog/basic");
  await button(page, "Rename project").focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Rename project" });
  await expect(dialog).toHaveAccessibleDescription("Everyone in the project sees the new name.");
  await expect(dialog.getByRole("textbox", { name: "Name" })).toBeFocused();

  const reached: string[] = [];
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press(tabKey(browserName));
    reached.push(
      await page.evaluate(() => {
        const at = document.activeElement!;
        return at.closest("[role=dialog]") ? at.getAttribute("aria-label") || at.textContent || at.id : "outside";
      }),
    );
  }
  expect(reached).toEqual(["Cancel", "Save", "Close", "project-name"]);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button(page, "Rename project")).toBeFocused();
});

test("a form inside submits with Enter and closes", async ({ page }) => {
  await page.goto("/preview/dialog/basic");
  await button(page, "Rename project").click();
  await page.getByRole("textbox", { name: "Name" }).fill("Autumn launch");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeHidden();
  await button(page, "Rename project").click();
  await expect(page.getByRole("textbox", { name: "Name" })).toHaveValue("Autumn launch");
});

test("a question starts on the safe answer, and a press outside closes it", async ({ page }) => {
  await page.goto("/preview/dialog/confirm");
  await button(page, "Delete project").click();
  await expect(button(page, "Keep it")).toBeFocused();
  await settled(page);
  await page.mouse.click(20, 20);
  await expect(page.getByRole("dialog")).toBeHidden();
});

for (const example of ["basic", "confirm", "scrolling", "popups-inside"]) {
  test(`${example} is accessible and readable when open`, async ({ page }) => {
    await page.setViewportSize(phone);
    await page.goto(`/preview/dialog/${example}`);
    await page.locator("[data-slot=dialog-trigger]").click();
    await settled(page);
    expect((await new AxeBuilder({ page }).include("[role=dialog]").analyze()).violations).toEqual([]);
    if (example !== "scrolling") expect(await lowTextContrast(page)).toEqual([]);
  });
}

for (const size of [phone, { width: 320, height: 568 }, { width: 1440, height: 700 }]) {
  test(`long content scrolls between the title and the buttons at ${size.width}px`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto("/preview/dialog/scrolling");
    await button(page, "Read the rules").click();
    await settled(page);
    const dialog = page.getByRole("dialog");
    const box = (await dialog.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(16);
    expect(box.y).toBeGreaterThanOrEqual(16);
    expect(box.x + box.width).toBeLessThanOrEqual(size.width - 16);
    expect(box.y + box.height).toBeLessThanOrEqual(size.height - 16);

    // The only buttons come after the text, so focus starts on the panel and not at the end.
    await expect(dialog).toBeFocused();
    expect(await dialog.evaluate((el) => el.scrollTop)).toBe(0);
    const fixed = [page.getByRole("heading", { name: "Community rules" }), button(page, "I agree"), button(page, "Close")];
    const places = () => Promise.all(fixed.map((part) => part.boundingBox()));
    const before = await places();
    for (const part of fixed) await expect(part).toBeInViewport({ ratio: 1 });
    await dialog.evaluate((el) => el.scrollTo(0, el.scrollHeight));
    await expect(page.getByText("The first time, a moderator")).toBeInViewport({ ratio: 1 });
    expect(await places()).toEqual(before);
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  });
}

test("on a very short screen the title and buttons scroll along", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 320 });
  await page.goto("/preview/dialog/scrolling");
  await button(page, "Read the rules").click();
  await settled(page);
  await expect(page.getByRole("heading", { name: "Community rules" })).toBeInViewport({ ratio: 1 });
  await expect(button(page, "I agree")).not.toBeInViewport();
  await button(page, "I agree").focus();
  await expect(button(page, "I agree")).toBeInViewport({ ratio: 1 });
});

test("a touch focuses the panel, so the keyboard stays closed", async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: phone });
  await page.goto("/preview/dialog/basic", { waitUntil: "networkidle" });
  await button(page, "Rename project").tap();
  await expect(page.getByRole("dialog")).toBeFocused();
  await page.close();
});

test("stays above the keyboard on a phone", async ({ page }) => {
  await page.setViewportSize(phone);
  // The keyboard can't be opened here, so say what a phone says when it is.
  await page.addInitScript(() => {
    const visible = Object.assign(new EventTarget(), { scale: 1, offsetTop: 0, height: 844 });
    Object.defineProperty(window, "visualViewport", { value: visible });
  });
  await page.goto("/preview/dialog/basic");
  await button(page, "Rename project").click();
  await settled(page);
  await page.evaluate(() => {
    Object.assign(window.visualViewport!, { height: 360 });
    window.visualViewport!.dispatchEvent(new Event("resize"));
  });
  for (const part of [page.getByRole("heading", { name: "Rename project" }), page.getByRole("textbox"), button(page, "Save")]) {
    const box = (await part.boundingBox())!;
    expect(box.y).toBeGreaterThan(16);
    expect(box.y + box.height).toBeLessThan(360 - 16);
  }
});

for (const how of ["mouse", "keyboard"] as const) {
  test(`opens from a menu by ${how}, and leaves the page usable`, async ({ page }) => {
    await page.goto("/preview/dialog/from-menu");
    const file = button(page, "File");
    const dialog = page.getByRole("dialog", { name: "Budget 2027" });
    // Twice, because leftovers of the first time would break the second.
    for (let i = 0; i < 2; i++) {
      if (how === "mouse") {
        await file.click();
        await page.getByRole("menuitem", { name: "Details…" }).click();
      } else {
        await file.focus();
        await page.keyboard.press("Enter");
        await expect(page.getByRole("menuitem", { name: "Make a copy" })).toBeFocused();
        await page.keyboard.press("ArrowDown");
        await page.keyboard.press("Enter");
      }
      await expect(dialog).toBeVisible();
      await expect(page.getByRole("menu")).toBeHidden();
      await expect(button(page, "Close")).toBeFocused();
      await settled(page);
      if (how === "mouse") await button(page, "Close").click();
      else await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(file).toBeFocused();
    }
    expect(await page.evaluate(() => getComputedStyle(document.body).pointerEvents)).toBe("auto");
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).overflowY)).not.toBe("hidden");
  });
}

test("a menu and a popover open on top, and Escape closes one layer at a time", async ({ page }) => {
  await page.goto("/preview/dialog/popups-inside");
  await button(page, "Share").click();
  const dialog = page.getByRole("dialog", { name: "Share this folder" });
  await settled(page);

  await button(page, "Can view").click();
  await page.getByRole("menuitemradio", { name: "Can edit" }).click();
  await expect(page.getByRole("menuitemradio", { name: "Can edit" })).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toBeHidden();
  await expect(dialog).toBeVisible();
  await expect(button(page, "Can edit")).toBeFocused();

  await button(page, "Who can open the link?").click();
  const popover = page.getByRole("dialog", { name: "No account needed" });
  await expect(popover).toBeVisible();
  // On top of the dialog, not behind it
  expect(
    await popover.evaluate((el) => {
      const { x, y, width, height } = el.getBoundingClientRect();
      return el.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    }),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(popover).toBeHidden();
  await expect(dialog).toBeVisible();
  await expect(button(page, "Who can open the link?")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button(page, "Share")).toBeFocused();
});
