import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { expectFocusRing } from "../focus-ring";
import { lowTextContrast } from "../contrast";

const phone = { width: 390, height: 844 };
const trigger = (page: Page) => page.locator("[data-slot=sidebar-trigger]");
const link = (page: Page, name: string) => page.getByRole("link", { name });
const axe = async (page: Page) =>
  (await new AxeBuilder({ page }).exclude("[data-base-ui-focus-guard]").analyze()).violations;

test("closes and opens with the button and the shortcut", async ({ page }) => {
  await page.goto("/preview/sidebar/basic");
  await expect(link(page, "Inbox")).toHaveAttribute("aria-current", "page");
  await expectFocusRing(link(page, "Sent"));
  const inset = page.locator("[data-slot=sidebar-inset]");
  const width = async () => Math.round((await inset.boundingBox())!.width);
  const before = await width();

  await trigger(page).click();
  // Hidden, so the keyboard skips it too.
  await expect(link(page, "Inbox")).toBeHidden();
  await expect.poll(width).toBe(before + 256);
  expect(await page.evaluate(() => document.cookie)).toContain("sidebar_state=false");
  expect(await axe(page)).toEqual([]);

  await page.keyboard.press("Control+b");
  await expect(link(page, "Inbox")).toBeVisible();
  await expect.poll(width).toBe(before);
  expect(await page.evaluate(() => document.cookie)).toContain("sidebar_state=true");
});

test("keeps its icons, with a tooltip for each", async ({ page }) => {
  await page.goto("/preview/sidebar/icons");
  const panel = page.locator("[data-slot=sidebar-container]");
  const width = async () => Math.round((await panel.boundingBox())!.width);
  const tooltip = page.locator("[data-slot=tooltip-content]");
  expect(await width()).toBe(57);
  await link(page, "Guests").focus();
  await expect(tooltip).toHaveText("Guests");
  const { width: row, height } = (await link(page, "Guests").boundingBox())!;
  expect([row, height]).toEqual([40, 40]);

  await page.locator("[data-slot=sidebar-rail]").click({ position: { x: 12, y: 200 } });
  await expect.poll(width).toBe(256);
  await link(page, "Reports").focus();
  await page.waitForTimeout(600);
  await expect(tooltip).toHaveCount(0);
});

test("rows open a submenu, and show their menu button on hover", async ({ page }) => {
  await page.goto("/preview/sidebar/submenu");
  const billing = page.getByRole("button", { name: "Billing" });
  await billing.focus();
  await page.keyboard.press("Enter");
  await expect(billing).toHaveAttribute("aria-expanded", "true");
  await expect(link(page, "Invoices")).toBeVisible();

  const actions = page.getByRole("button", { name: "Actions for Website redesign" });
  await expect(actions).toHaveCSS("opacity", "0");
  await page.mouse.move(5, 5);
  await link(page, "Website redesign").hover();
  await expect(actions).toHaveCSS("opacity", "1");
  await actions.click();
  await expect(page.getByRole("menuitem", { name: "Rename" })).toBeVisible();
});

test("opens as a drawer on a phone", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.goto("/preview/sidebar/basic");
  const drawer = page.getByRole("dialog", { name: "Sidebar" });
  await expect(link(page, "Inbox")).toHaveCount(0);
  await trigger(page).focus();
  await page.keyboard.press("Enter");
  await expect(drawer).toBeVisible();
  await expect.poll(async () => (await page.locator("[data-slot=drawer-popup]").boundingBox())!.x).toBe(0);
  expect(await axe(page)).toEqual([]);
  expect(await lowTextContrast(page)).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(trigger(page)).toBeFocused();

  await trigger(page).click();
  await link(page, "Drafts").click();
  await expect(drawer).toBeHidden();
  await expect(page).toHaveURL(/#drafts$/);
});

test("the variants have room for the same content", async ({ page }) => {
  await page.goto("/preview/sidebar/variants");
  for (const variant of ["Sidebar", "Floating", "Inset"]) {
    await page.getByRole("radio", { name: variant }).click();
    await expect(page.locator("[data-slot=sidebar]")).toHaveAttribute("data-variant", variant.toLowerCase());
    await expect(link(page, "Garden plan")).toBeInViewport({ ratio: 1 });
    expect(await axe(page)).toEqual([]);
  }
});

test("the corners of the search field share their center with those of the panel", async ({ page }) => {
  await page.goto("/preview/sidebar/variants");
  const corner = (selector: string) =>
    page.locator(selector).evaluate((el) => parseFloat(getComputedStyle(el).borderTopRightRadius));
  const gap = async (panel: string) => {
    const [outer, inner] = [(await page.locator(panel).boundingBox())!, (await page.locator("[data-slot=sidebar-input]").boundingBox())!];
    return outer.x + outer.width - inner.x - inner.width;
  };
  // The drawer slides in first.
  const check = (panel: string) =>
    expect
      .poll(async () => Math.abs((await corner(panel)) - (await gap(panel)) - (await corner("[data-slot=sidebar-input]"))))
      .toBeLessThan(0.5);
  await check("[data-slot=sidebar-inner]");
  await page.setViewportSize(phone);
  await trigger(page).click();
  await check("[data-slot=drawer-popup]");
});

test("the open page has the system colors in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari has no high contrast mode.");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/sidebar/basic");
  const styles = (name: RegExp) =>
    page.getByRole("link", { name }).evaluate((el) => {
      const probe = document.createElement("i");
      probe.style.cssText = "forced-color-adjust: none; background: Highlight; color: HighlightText";
      document.body.append(probe);
      const pick = ({ backgroundColor, color, backgroundImage }: CSSStyleDeclaration) => ({ backgroundColor, color, backgroundImage });
      const found = [pick(getComputedStyle(el)), pick(getComputedStyle(probe))];
      probe.remove();
      return found;
    });
  const [open, system] = await styles(/Inbox/);
  expect(open).toEqual(system);
  const [other] = await styles(/Sent/);
  expect(other!.backgroundColor).not.toBe(system!.backgroundColor);
});

// With `contain: layout` on the frame, WebKit looked for the rows where they were before the page scrolled.
test("in a part of the page, its rows react after the page has scrolled", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/docs/components/sidebar");
  const row = page.locator("[data-slot=sidebar-menu-button]").filter({ visible: true }).nth(2);
  await page.evaluate(() => window.scrollTo({ top: 250, behavior: "instant" }));
  await expect(row).toBeInViewport();
  await row.hover({ timeout: 5000 });
  await expect.poll(() => row.evaluate((element) => element.matches(":hover"))).toBe(true);
});

test("the button says whether it is open, and gets the focus that the shortcut would hide", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto("/preview/sidebar/basic");
  const trigger = page.locator("[data-slot=sidebar-trigger]");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.locator("[data-slot=sidebar-menu-button]").nth(1).focus();
  await page.keyboard.press("Control+b");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

test("the Close button of the drawer shows when the keyboard reaches it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/preview/sidebar/basic");
  await page.locator("[data-slot=sidebar-trigger]").focus();
  await page.keyboard.press("Enter");
  const close = page.getByRole("button", { name: "Close", exact: true });
  await expect(close).toHaveCount(1);
  expect((await close.boundingBox())!.width).toBeLessThanOrEqual(1);
  await page.keyboard.press("Shift+Tab");
  await expect(close).toBeFocused();
  expect((await close.boundingBox())!.height).toBeGreaterThanOrEqual(24);
  await expect(close).toBeInViewport({ ratio: 1 });
});

test("the button only looks pressed under the pointer, not while the sidebar is open", async ({ page }) => {
  await page.goto("/preview/sidebar/basic");
  const trigger = page.locator("[data-slot=sidebar-trigger]");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(trigger).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(trigger).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
  await page.mouse.move(5, 5);
  await trigger.hover();
  await expect(trigger).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});
