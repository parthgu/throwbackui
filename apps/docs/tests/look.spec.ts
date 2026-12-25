import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { edgeContrast, textContrast } from "./contrast";

// The page is about today, so every run gets the same one.
const today = new Date(2026, 11, 16, 12);

const phone = { width: 390, height: 844 };
// Safari only tabs to links with Option held, unless a system setting is on.
const tabKey = (browser: string) => (browser === "webkit" ? "Alt+Tab" : "Tab");
const focusIsInMenu = (page: Page) =>
  page.evaluate(() => Boolean(document.activeElement?.closest("[role=dialog]")));

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(today);
  await page.goto("/");
  // The calendars only render in the browser.
  await expect(page.locator("#calendar [data-slot=calendar]")).toHaveCount(2);
});

test("has no automated accessibility problems", async ({ page }) => {
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await page.setViewportSize(phone);
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("[data-slot=mobile-menu-row]").last()).toHaveCSS("opacity", "1");
  expect((await new AxeBuilder({ page }).include("[role=dialog]").analyze()).violations).toEqual([]);
});

test("only a disabled tile is dimmed, not one in an inert preview", async ({ page }) => {
  await expect(page.locator("[inert] [data-slot=tile]").first()).toHaveCSS("opacity", "1");
  await expect(page.locator("#tile").getByRole("button", { name: "Disabled" })).toHaveCSS("opacity", "0.5");
});

test("does not scroll sideways", async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(extra, `at ${width}px`).toBe(0);
  }
});

test("menu works by keyboard", async ({ page, browserName }) => {
  await page.setViewportSize(phone);
  const open = page.getByRole("button", { name: "Open menu" });
  await open.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("dialog", { name: "Throwback UI" });
  await expect(menu).toBeVisible();
  await expect.poll(() => focusIsInMenu(page)).toBe(true);

  // Once around, and a little further
  const reached = new Set<string>();
  for (let i = 0; i < 13; i++) {
    await page.keyboard.press(tabKey(browserName));
    await expect.poll(() => focusIsInMenu(page)).toBe(true);
    reached.add(await page.evaluate(() => document.activeElement!.textContent));
  }
  expect(reached.size).toBeGreaterThanOrEqual(10);

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(open).toBeFocused();
});

test("a menu tile closes the menu and goes to its section", async ({ page }) => {
  await page.setViewportSize(phone);
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog");
  await menu.getByRole("link", { name: "Bubble" }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#bubble$/);
  await expect(page.locator("#bubble-title")).toBeInViewport();
});

test("segmented control moves with arrow keys, and the thumb follows", async ({ page }) => {
  const group = page.getByRole("radiogroup", { name: "Range" });
  const month = group.getByRole("radio", { name: "Month" });
  await group.getByRole("radio", { name: "Week" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(month).toBeFocused();
  await expect(month).toBeChecked();

  const thumb = group.locator("[data-slot=segmented-control-thumb]");
  await expect
    .poll(async () => {
      const [a, b] = [await thumb.boundingBox(), await month.boundingBox()];
      return Math.abs(a!.x - b!.x) + Math.abs(a!.width - b!.width);
    })
    .toBeLessThan(1);

  await page.keyboard.press("ArrowRight");
  await expect(group.getByRole("radio", { name: "Day" })).toBeChecked();
});

test("empty feedback shows an error on the field", async ({ page }) => {
  await page.getByRole("button", { name: "Open an issue" }).click();
  const input = page.getByRole("textbox", { name: "What should change?" });
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(input).toBeFocused();
  await expect(page.getByText("Write a few words first.")).toBeVisible();
});

test("Input takes its error and disabled states from Base UI's Field", async ({ page }) => {
  // Fails if the page and the package ever load two copies of Base UI.
  const input = page.locator("#input");
  await expect(input.getByRole("textbox", { name: "Package name" })).toHaveAttribute("aria-invalid", "true");
  await expect(input.getByRole("textbox", { name: "License" })).toBeDisabled();
});

test("calendar works by keyboard", async ({ page }) => {
  const calendar = page.locator("#calendar [data-slot=calendar]").first();
  await calendar.locator("[data-selected-single=true]").focus();
  const day = () => page.evaluate(() => (document.activeElement as HTMLElement).dataset.day!);
  const start = new Date(await day());
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  const expected = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 8);
  await expect.poll(day).toBe(expected.toLocaleDateString("en-US"));
  await page.keyboard.press("Enter");
  await expect(calendar.locator("[data-selected-single=true]")).toHaveAttribute(
    "data-day",
    expected.toLocaleDateString("en-US"),
  );
  await expect(page.locator(":focus")).toHaveAttribute("data-day", expected.toLocaleDateString("en-US"));
});

test("days are about 44px on a phone and shrink to fit a small one", async ({ page }) => {
  const day = page.locator("#calendar [data-day]").first();
  await page.setViewportSize(phone);
  const { width, height } = (await day.boundingBox())!;
  expect(width).toBeCloseTo(44, 0);
  expect(height).toBeCloseTo(44, 0);
  await page.setViewportSize({ width: 320, height: 640 });
  expect((await day.boundingBox())!.width).toBeGreaterThan(34);
});

test("date picker picks one date by keyboard", async ({ page }) => {
  const trigger = page.locator("#date-picker").getByRole("button", { name: "Release date" });
  await expect(trigger).toHaveAccessibleDescription("Pick a date");
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Choose a date" });
  await expect(dialog.getByRole("application", { name: "December 2026" })).toBeVisible();

  // It opens on today, and the arrow keys work straight away.
  await expect(page.locator(":focus")).toHaveAttribute("data-day", today.toLocaleDateString("en-US"));
  await page.keyboard.press("ArrowDown");
  const next = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7);
  await expect(page.locator(":focus")).toHaveAttribute("data-day", next.toLocaleDateString("en-US"));
  await page.keyboard.press("PageDown");
  await expect(dialog.getByRole("application", { name: "January 2027" })).toBeVisible();
  await page.keyboard.press("PageUp");
  await expect(page.locator(":focus")).toHaveAttribute("data-day", next.toLocaleDateString("en-US"));
  // Colors only count once the fade is over.
  await expect(dialog).toHaveCSS("opacity", "1");
  expect((await new AxeBuilder({ page }).include("[role=dialog]").analyze()).violations).toEqual([]);

  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAccessibleDescription(
    next.toLocaleDateString("en-US", { dateStyle: "medium" }),
  );
});

test("date picker waits for both ends of a range, and starts over after that", async ({ page }) => {
  const trigger = page.locator("#date-picker").getByRole("button", { name: "Test period" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Choose dates" });
  const days = dialog.locator("button[data-day]");
  await days.nth(10).click();
  await expect(dialog).toBeVisible();
  await days.nth(16).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toHaveText(/\d.+–.+\d/);
  const picked = await trigger.textContent();
  expect(
    await trigger.locator("span").evaluate((el) => el.scrollWidth - el.clientWidth),
    "cut off",
  ).toBe(0);

  await trigger.click();
  await expect(dialog.locator("button[data-range-middle=true]")).toHaveCount(5);
  await days.nth(20).click();
  await expect(dialog.locator("button[data-range-middle=true]")).toHaveCount(0);
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveText(picked!);
});

test("a bubble keeps its shape while text streams in", async ({ page }) => {
  const log = page.getByRole("log");
  const question = page.getByRole("button", { name: "Does the glass need blur?" });
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(log).toHaveAttribute("aria-busy", "true");
  const reply = log.locator("[data-slot=bubble-content]").last();
  const heights: number[] = [];
  while ((await log.getAttribute("aria-busy")) === "true") {
    const box = await reply.boundingBox();
    if (box) heights.push(box.height);
  }
  await expect(reply).toContainText("every current browser.");
  await expect(question).toBeFocused();
  // Never shorter than one line, and it only ever grows.
  expect(new Set(heights).size).toBeGreaterThan(1);
  expect(Math.min(...heights)).toBeGreaterThanOrEqual(40);
  expect(heights).toEqual(heights.toSorted((a, b) => a - b));
});

test("focus ring is visible on every kind of control", async ({ page }) => {
  await page.keyboard.press("Tab");
  const controls = {
    "gel button": page.locator("#button").getByRole("button", { name: "Default" }).first(),
    "ghost button": page.locator("#button").getByRole("button", { name: "Ghost" }),
    input: page.locator("#input").getByRole("textbox", { name: "Project name" }),
    segment: page.locator("#segmented-control").getByRole("radio", { name: "Week" }),
    tile: page.locator("#tile [data-slot=tile]").first(),
    day: page.locator("#calendar [data-selected-single=true]"),
    "date picker": page.locator("#date-picker [data-slot=date-picker]").first(),
  };
  for (const [name, control] of Object.entries(controls)) {
    await control.focus();
    await expect(control, name).toBeFocused();
    const ring = await control.evaluate((el) => {
      const { outlineStyle, outlineWidth, outlineColor } = getComputedStyle(el);
      return [outlineStyle, outlineWidth, outlineColor].join(" ");
    });
    expect(ring, name).toBe("solid 2px rgb(10, 79, 192)");
  }
});

test("reduced motion turns movement off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize(phone);
  await page.getByRole("button", { name: "Open menu" }).click();
  for (const slot of ["mobile-menu-row", "tile"]) {
    await expect(page.getByRole("dialog").locator(`[data-slot=${slot}]`).first()).toHaveCSS(
      "transition-property",
      "none",
    );
  }
  await expect(page.locator("[data-slot=segmented-control-thumb]").first()).toHaveCSS(
    "transition-property",
    "none",
  );
});

test("text is at least 4.5:1 and input edges at least 3:1", async ({ page }, info) => {
  const button = page.locator("#button");
  const input = page.locator("#input");
  const bubble = page.locator("#bubble");
  const text = {
    "gel button": button.getByRole("button", { name: "Default" }).first(),
    "silver button": button.getByRole("button", { name: "Secondary" }),
    "destructive button": button.getByRole("button", { name: "Destructive" }),
    "link button": button.getByRole("button", { name: "Link" }),
    "gel bubble": bubble.getByText("Default, on the end side"),
    "glass bubble": bubble.getByText("Secondary, on the start side"),
    "destructive bubble": bubble.getByText("Destructive, for"),
    "tile title": page.locator("#tile").getByText("Tall", { exact: true }),
    "tile description": page.locator("#tile").getByText("With media"),
    "chosen segment": page.locator("#segmented-control").getByRole("radio", { name: "Week" }),
    "other segment": page.locator("#segmented-control").getByRole("radio", { name: "Month" }),
    "input placeholder": input.getByRole("textbox", { name: "Project name" }),
    "input error": input.getByText("Use lowercase"),
    "picked day": page.locator("#calendar [data-selected-single=true]"),
    "end of a range": page.locator("#calendar [data-range-end=true]"),
    "day inside a range": page.locator("#calendar [data-range-middle=true]").first(),
    "day outside the month": page.locator("#calendar [data-outside=true] button").first(),
    weekday: page.locator("#calendar [data-slot=calendar] th").first(),
    "date picker placeholder": page.locator("#date-picker").getByText("Pick a date").first(),
    "muted page text": input.getByText("You can change this later."),
  };
  const edges = {
    "input edge": input.getByRole("textbox", { name: "Project name" }),
    "input edge on a card": page.getByRole("textbox", { name: "What should change?" }),
    "date picker edge": page.locator("#date-picker [data-slot=date-picker]").first(),
    "input edge, error": input.getByRole("textbox", { name: "Package name" }),
  };

  const measured: Record<string, number> = {};
  for (const [name, target] of Object.entries(text)) {
    measured[name] = await textContrast(target);
    expect.soft(measured[name], name).toBeGreaterThanOrEqual(4.5);
  }
  for (const [name, target] of Object.entries(edges)) {
    measured[name] = await edgeContrast(target);
    expect.soft(measured[name], name).toBeGreaterThanOrEqual(3);
  }
  await info.attach("contrast.json", { body: JSON.stringify(measured, null, 2) });
  if (info.project.name === "chromium") console.log(measured);
});
