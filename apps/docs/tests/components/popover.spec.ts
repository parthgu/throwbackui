import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";

// Presses only count once the page runs in the browser.
const open = (page: Page, example: string) => page.goto(`/preview/popover/${example}`, { waitUntil: "networkidle" });

test("opens and closes from the button by keyboard", async ({ page }) => {
  await open(page, "basic");
  const button = page.getByRole("button", { name: "Who can see this?" });
  const panel = page.getByRole("dialog", { name: "Only your team" });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  for (const key of ["Enter", "Space"]) {
    await button.focus();
    await page.keyboard.press(key);
    await expect(panel).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toHaveAccessibleDescription(/^Six people/);
    await expect(panel).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();
  }
});

test("has no automated accessibility problems while open", async ({ page }) => {
  for (const example of ["basic", "form"]) {
    await open(page, example);
    await page.getByRole("button").click();
    // Colors only count once the fade is over.
    await expect(page.getByRole("dialog")).toHaveCSS("opacity", "1");
    // Base UI's own focus guards have no name in Safari.
    const axe = new AxeBuilder({ page }).exclude("[data-base-ui-focus-guard]");
    expect((await axe.analyze()).violations).toEqual([]);
  }
});

test("a press outside closes it", async ({ page }) => {
  await open(page, "basic");
  await page.getByRole("button").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("a form in it gets focus, checks its field and closes once it is saved", async ({ page }) => {
  await open(page, "form");
  const button = page.getByRole("button", { name: "Rename" });
  const field = page.getByRole("textbox", { name: "Name" });
  await button.click();
  await expect(field).toBeFocused();

  await field.fill("");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Enter a name.")).toBeVisible();
  await expect(field).toHaveAttribute("aria-invalid", "true");

  await field.fill("Summer launch");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByText("Summer launch")).toBeVisible();
  await expect(button).toBeFocused();
});

test("Tab moves through the content and out of it again", async ({ page, browserName }) => {
  // Safari only tabs to buttons when a system setting is on.
  test.skip(browserName === "webkit");
  await open(page, "form");
  await page.getByRole("button", { name: "Rename" }).click();
  await expect(page.getByRole("textbox", { name: "Name" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Save" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("opened by touch, focus goes to the panel and not to a text box", async ({ browser, baseURL, browserName }) => {
  test.skip(browserName === "firefox", "Playwright has no touch in Firefox");
  const context = await browser.newContext({ baseURL, hasTouch: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await open(page, "form");
  await page.getByRole("button", { name: "Rename" }).tap();
  await expect(page.getByRole("dialog")).toBeFocused();
  await context.close();
});

test("opens on the side it is told to, and moves when there is no room", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 700 });
  await open(page, "positions");
  const boxes = async (name: string) => {
    const button = page.getByRole("button", { name, exact: true });
    await button.click();
    const panel = page.getByRole("dialog", { name });
    await expect(panel).toHaveCSS("opacity", "1");
    const found = [(await button.boundingBox())!, (await panel.boundingBox())!] as const;
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    return found;
  };
  let [button, panel] = await boxes("Top");
  expect(panel.y + panel.height).toBeLessThanOrEqual(button.y);
  expect(panel.x + panel.width / 2).toBeCloseTo(button.x + button.width / 2, -0.5);
  [button, panel] = await boxes("Bottom, start");
  expect(panel.y).toBeGreaterThanOrEqual(button.y + button.height);
  expect(Math.abs(panel.x - button.x)).toBeLessThan(1);
  [button, panel] = await boxes("Bottom, end");
  expect(Math.abs(panel.x + panel.width - button.x - button.width)).toBeLessThan(1);
  [button, panel] = await boxes("End side");
  expect(panel.x).toBeGreaterThanOrEqual(button.x + button.width);

  await page.setViewportSize({ width: 320, height: 640 });
  for (const name of ["Top", "Bottom, start", "Bottom, end", "End side"]) {
    [button, panel] = await boxes(name);
    expect(panel.x, name).toBeGreaterThanOrEqual(7);
    expect(panel.x + panel.width, name).toBeLessThanOrEqual(313);
  }
});

test("reduced motion turns the fade off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "basic");
  await page.getByRole("button").click();
  await expect(page.getByRole("dialog")).toHaveCSS("transition-property", "none");
});

test("a modal one keeps the keyboard inside", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari only tabs to buttons when a system setting is on.");
  await page.goto("/preview/popover/modal");
  const trigger = page.getByRole("button", { name: "Share" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const panel = page.getByRole("dialog", { name: "Share this album" });
  const cancel = panel.getByRole("button", { name: "Cancel" });
  const create = panel.getByRole("button", { name: "Create link" });
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(create).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(create).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();
});
