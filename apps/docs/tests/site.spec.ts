// The home page, the menu, the search box and what every page shares. The docs pages are in docs.spec.ts.
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "./test";
import { lowTextContrast } from "./contrast";

const phone = { width: 390, height: 844 };
// Base UI puts unnamed buttons around an open popup in Safari, to keep VoiceOver inside.
const problems = async (page: Page) =>
  (await new AxeBuilder({ page }).exclude("[data-base-ui-focus-guard]").analyze()).violations;

const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (error) => errors.push(`${error}\n${error.stack}`));
  page.on("console", (message) => {
    // Firefox gives this advice whenever a popup follows its button while the page scrolls.
    if (message.text().includes("scroll-linked positioning effect")) return;
    if (message.type() === "error" || message.type() === "warning") errors.push(message.text());
  });
  await page.goto("/");
  // Base UI connects labels and controls in the browser. On a slow machine that is a while after the
  // last file has loaded, so wait for a control to have its name.
  await expect(page.getByRole("switch", { name: "Gift wrap" })).toBeAttached({ timeout: 15_000 });
});
test.afterEach(({ page }) => {
  // The home page fetches scripts for its links in the background. If a test leaves while it does,
  // Firefox warns that they failed, so ignore that for a page that is no longer open.
  const left = (error: string) =>
    error.includes("Loading failed for the <script>") && !error.includes(`{file: "${page.url()}"`);
  expect(errors.filter((error) => !left(error))).toEqual([]);
});

test("home page is accessible, readable and never scrolls sideways", async ({ page }) => {
  expect(await problems(page)).toEqual([]);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
      `at ${width}px`,
    ).toBe(0);
  }
  for (const screen of ["Project", "Team", "Pricing"]) {
    await page.getByRole("radiogroup", { name: "Example screen" }).getByRole("radio", { name: screen }).click();
    await expect(page.getByRole("region", { name: screen })).toBeVisible();
    expect(await lowTextContrast(page), screen).toEqual([]);
    expect(await problems(page), screen).toEqual([]);
  }
});

test("the main menu opens, works by keyboard and closes on the way to a page", async ({ page }) => {
  const menu = page.getByRole("navigation", { name: "Main" });
  const components = menu.getByRole("button", { name: "Components" });
  await components.focus();
  await page.keyboard.press("Enter");
  const link = page.getByRole("link", { name: "Date Picker", exact: true }).first();
  await expect(link).toBeVisible();
  await expect(page.locator("[data-slot=tile]").filter({ hasText: "Full screen, for phones" })).toBeInViewport({ ratio: 1 });
  await expect(page.locator("nav[data-side]")).toHaveCSS("opacity", "1");
  // The links fade in after the panel. The spinner on this page never ends, so leave it out.
  await page.waitForFunction(() =>
    document.getAnimations().every(({ playState, effect }) => playState !== "running" || effect?.getTiming().iterations === Infinity),
  );
  expect(await problems(page)).toEqual([]);
  expect(await lowTextContrast(page)).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(components).toHaveAttribute("aria-expanded", "false");
  await expect(components).toBeFocused();

  await components.click();
  await link.click();
  await expect(page).toHaveURL(/\/docs\/components\/date-picker$/);
  await expect(components).toHaveAttribute("aria-expanded", "false");
});

test("a link to another page opens it at the top", async ({ page }) => {
  const header = page.getByRole("banner");
  // How far down the page is while it settles. It can start at the top and then scroll away.
  const furthest = () =>
    page.evaluate(async () => {
      let y = 0;
      for (let frame = 0; frame < 30; frame++) {
        await new Promise(requestAnimationFrame);
        y = Math.max(y, scrollY);
      }
      return y;
    });
  for (const start of [0, 900]) {
    await page.goto("/docs/components/button");
    await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), start);
    await header.getByRole("link", { name: "Throwback UI" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Retro-style React components" })).toBeAttached();
    expect(await furthest(), `home page, from ${start}px down`).toBe(0);

    await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), start);
    await page.getByRole("main").getByRole("link", { name: "Get started" }).first().dispatchEvent("click");
    await expect(page.getByRole("heading", { level: 1, name: "Quick start" })).toBeAttached();
    expect(await furthest(), `docs page, from ${start}px down`).toBe(0);
  }
});

test("the theme follows the system until one is picked", async ({ page }) => {
  const html = page.locator("html");
  const isDark = /(^| )dark( |$)/;
  const toggle = page.getByRole("banner").getByRole("button", { name: "Dark mode" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(html).toHaveClass(isDark);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(html).not.toHaveClass(isDark);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");

  // A choice wins over the system, and is still there on the next visit before the page is drawn.
  await toggle.click();
  await expect(html).toHaveClass(isDark);
  await page.goto("/docs/quick-start", { waitUntil: "commit" });
  await expect(html).toHaveClass(isDark);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  // Going back to what the system uses means following it again.
  await toggle.click();
  await expect(html).not.toHaveClass(isDark);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(html).toHaveClass(isDark);

  await page.setViewportSize(phone);
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog", { name: "Throwback UI" }).getByRole("button", { name: "Dark mode" }).click();
  await expect(html).not.toHaveClass(isDark);
});

test("the tiles at the top work", async ({ page }) => {
  const alerts = page.getByRole("button", { name: "Alerts" });
  await expect(alerts).toHaveAttribute("aria-pressed", "true");
  await alerts.click();
  await expect(alerts).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByText("4 nights")).toBeVisible();
});

test("a task can be checked and added", async ({ page }) => {
  const project = page.getByRole("region", { name: "Project" });
  await expect(project.getByRole("status")).toHaveText("2 tasks left");
  await project.getByRole("checkbox", { name: "Test the form on mobile" }).click();
  await expect(project.getByRole("status")).toHaveText("1 task left");
  await project.getByRole("textbox", { name: "New task" }).fill("Send the invoice");
  await page.keyboard.press("Enter");
  await expect(project.getByRole("listitem")).toHaveCount(5);
  await project.getByRole("radio", { name: "Open", exact: true }).click();
  await expect(project.getByRole("listitem")).toHaveCount(2);
});

test("the menu goes to a page and closes", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog", { name: "Throwback UI" });
  await expect(menu.locator("[data-slot=mobile-menu-row]").last()).toHaveCSS("opacity", "1");
  expect(await problems(page)).toEqual([]);
  await menu.getByRole("link", { name: "Bubble" }).click();
  await expect(page).toHaveURL(/\/docs\/components\/bubble$/);
  await expect(menu).toBeHidden();
  await expect(page.getByRole("heading", { level: 1, name: "Bubble" })).toBeVisible();
});

test("search opens with a shortcut, and works by keyboard", async ({ page }) => {
  await page.keyboard.press("ControlOrMeta+k");
  const search = page.getByRole("dialog", { name: "Search the docs" });
  const box = search.getByRole("combobox", { name: "Search the docs" });
  await expect(box).toBeFocused();
  await expect(search).toHaveCSS("opacity", "1");
  expect(await problems(page)).toEqual([]);
  const top = (await search.boundingBox())!.y;

  await box.fill("switch");
  await expect(search.getByRole("option").first()).toContainText("Switch");
  // A shorter list must not move the box.
  expect((await search.boundingBox())!.y).toBeCloseTo(top, 0);

  await box.fill("qwerty");
  await expect(search.getByText("Nothing found")).toBeVisible();

  await box.fill("date pick");
  await expect(search.getByRole("option").first()).toContainText("Date Picker");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/docs\/components\/date-picker$/);
  await expect(search).toBeHidden();
});

test("search closes with Escape and gives focus back", async ({ page }) => {
  await page.setViewportSize(phone);
  const button = page.getByRole("button", { name: "Search" });
  await button.click();
  await expect(page.getByRole("combobox")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(button).toBeFocused();
});

test("the chat answers", async ({ page }) => {
  const log = page.getByRole("log", { name: "Example chat" });
  await page.getByRole("textbox", { name: "Message" }).fill("Hello");
  await page.keyboard.press("Enter");
  await expect(log).toHaveAttribute("aria-busy", "true");
  await expect(log).toContainText("comes from your own server.");
  await expect(log).toHaveAttribute("aria-busy", "false");
});

test("the booking form asks for dates, and then goes through", async ({ page }) => {
  const form = page.getByRole("form", { name: "Find a place to stay" });
  await form.getByRole("button", { name: "Find stays" }).click();
  await expect(form.getByText("Select your dates.")).toBeVisible();
  const [from, to] = [form.getByRole("textbox").nth(0), form.getByRole("textbox").nth(1)];
  await expect(from).toBeFocused();
  await from.fill("1/12/2027");
  await to.fill("1/15/2027");
  await expect(form.getByText("Select your dates.")).toBeHidden();
  // Held as long as a person holds it. If the form moves meanwhile, the click misses the button.
  await form.getByRole("button", { name: "Find stays" }).click({ delay: 100 });
  await expect(page.getByText("There are no real listings to search.")).toBeVisible();
});

test("a person can be removed from the team and brought back, or invited", async ({ page }) => {
  await page.getByRole("radio", { name: "Team" }).click();
  const people = page.getByRole("listitem").filter({ hasText: "@example.com" });
  await expect(people).toHaveCount(3);
  await page.getByRole("button", { name: "Options for Omar Haddad" }).click();
  await page.getByRole("menuitem", { name: "Remove" }).click();
  await expect(people).toHaveCount(2);
  await expect(page.getByRole("button", { name: "Invite someone" })).toBeFocused();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(people).toHaveCount(3);
  await expect(page.getByRole("dialog", { name: "Omar Haddad was removed" })).toBeHidden();

  await page.getByRole("button", { name: "Invite someone" }).click();
  const dialog = page.getByRole("dialog", { name: "Invite someone" });
  const email = dialog.getByRole("textbox", { name: "Email" });
  await email.fill("omar@example.com");
  await page.keyboard.press("Enter");
  await expect(dialog.getByText("This person is already on the team.")).toBeVisible();
  await email.fill("sam@example.com");
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(people).toHaveCount(4);
});

test("the switch above the prices changes them", async ({ page }) => {
  await page.getByRole("radio", { name: "Pricing" }).click();
  await page.getByRole("radio", { name: "Yearly" }).click();
  await expect(page.getByText("$120")).toBeVisible();
});

test("the first Tab offers to skip the navigation", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari only tabs to links when a system setting is on.");
  await page.goto("/docs/components/field");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest("main")))).toBe(true);
});

test("a page that doesn't exist has a way back", async ({ page }) => {
  const answer = await page.goto("/docs/nothing-here");
  expect(answer!.status()).toBe(404);
  expect(await problems(page)).toEqual([]);
  // The browser logs the 404 itself.
  errors.length = 0;
  await page.getByRole("link", { name: "Go to the homepage" }).click();
  await expect(page).toHaveURL("/");
});
