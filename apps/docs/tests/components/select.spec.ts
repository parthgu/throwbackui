import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { edgeContrast, lowTextContrast } from "../contrast";

const trigger = (page: Page) => page.getByRole("combobox");
const highlighted = (page: Page) => page.locator("[role=option][data-highlighted]");

test("opens, moves and picks with the keyboard, and gives focus back", async ({ page }) => {
  await page.goto("/preview/select/basic");
  for (const key of ["Enter", "Space", "ArrowDown", "ArrowUp"]) {
    await trigger(page).focus();
    await page.keyboard.press(key);
    await expect(page.getByRole("listbox"), key).toBeVisible();
    // It starts on the chosen option.
    await expect(highlighted(page)).toHaveText("Medium");
    await expect(highlighted(page)).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toBeHidden();
    await expect(trigger(page)).toBeFocused();
    await expect(trigger(page)).toHaveText("Medium");
  }
  await page.keyboard.press("Enter");
  await expect(highlighted(page)).toBeFocused();
  await page.keyboard.press("Home");
  await expect(highlighted(page)).toHaveText("Small");
  await page.keyboard.press("End");
  await expect(highlighted(page)).toHaveText("Large");
  await page.keyboard.press("ArrowUp");
  await expect(highlighted(page)).toHaveText("Medium");
  await page.keyboard.press("ArrowDown");
  await expect(highlighted(page)).toHaveText("Large");
  await page.keyboard.press("Enter");
  await expect(trigger(page)).toHaveText("Large");
  await expect(trigger(page)).toBeFocused();
});

test("typing goes to an option, with the list open or closed", async ({ page }) => {
  await page.goto("/preview/select/long");
  await trigger(page).focus();
  // The options are added a moment after focus, and there is nothing to find before that.
  await expect(page.getByRole("option", { includeHidden: true })).not.toHaveCount(0);
  await page.keyboard.type("sin");
  await expect(trigger(page)).toHaveText("Singapore");
  await page.waitForTimeout(800);
  await page.keyboard.press("Enter");
  await expect(highlighted(page)).toHaveText("Singapore");
  await page.keyboard.type("nai");
  await expect(highlighted(page)).toHaveText("Nairobi");
  await expect(highlighted(page)).toBeInViewport();
});

test("the chosen option opens exactly over the button", async ({ page }) => {
  await page.goto("/preview/select/basic");
  const before = (await page.locator("[data-slot=select-value]").boundingBox())!;
  await trigger(page).click();
  const option = page.getByRole("option", { name: "Medium" });
  await expect(option).toHaveAttribute("aria-selected", "true");
  const label = (await option.getByText("Medium").boundingBox())!;
  expect(Math.abs(label.x - before.x)).toBeLessThanOrEqual(1);
  expect(Math.abs(label.y - before.y)).toBeLessThanOrEqual(1);
});

test("a long list scrolls and stays on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/preview/select/long");
  await trigger(page).click();
  const popup = page.locator("[data-slot=select-content]");
  await expect(popup).toBeVisible();
  const box = (await popup.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(320);
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(568);
  // The long label is cut off with an ellipsis, and nothing scrolls sideways.
  const label = page.getByRole("option", { name: /Los Angeles/ }).locator("div, span").first();
  expect(await label.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  await expect(label).toHaveCSS("text-overflow", "ellipsis");
  const list = page.getByRole("listbox");
  expect(await list.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);

  await page.keyboard.press("End");
  await expect(page.getByRole("option", { name: "Auckland" })).toBeInViewport({ ratio: 1 });
  await expect(page.locator("[data-slot=select-scroll-up-button]")).toBeVisible();
});

test("has no accessibility problems while it is open", async ({ page }) => {
  await page.goto("/preview/select/groups");
  await trigger(page).click();
  await expect(page.getByRole("group", { name: "Teams" })).toBeVisible();
  const popup = "[data-slot=select-content]";
  await expect(page.locator(popup)).toHaveCSS("opacity", "1");
  await expect(page.getByRole("option", { name: /Billing/ })).toBeDisabled();
  expect((await new AxeBuilder({ page }).include(popup).analyze()).violations).toEqual([]);
  expect(await lowTextContrast(page)).toEqual([]);
});

test("lines up with an Input", async ({ page }) => {
  await page.goto("/preview/select/form");
  const look = (role: "textbox" | "combobox") =>
    page.getByRole(role).evaluate((el) => {
      // The ring has no color of its own until it shows.
      const ring = el.matches(":focus-visible") ? getComputedStyle(el).outlineColor : "";
      const { top, height } = el.getBoundingClientRect();
      const styles = getComputedStyle(el);
      const names = [
        "borderTopColor", "borderTopWidth", "borderTopLeftRadius", "backgroundColor", "fontSize",
        "lineHeight", "letterSpacing", "paddingLeft", "outlineOffset", "outlineWidth", "boxShadow",
      ] as const;
      return { top, height, ring, ...Object.fromEntries(names.map((name) => [name, styles[name]])) };
    });
  const focused = async (role: "textbox" | "combobox") => {
    await page.getByRole(role).focus();
    await page.waitForTimeout(200);
    return look(role);
  };
  expect(await look("combobox")).toEqual(await look("textbox"));
  expect(await edgeContrast(trigger(page))).toBeGreaterThanOrEqual(3);

  const color = (role: "textbox" | "combobox", pseudo?: string) =>
    page.getByRole(role).evaluate((el, pseudo) => getComputedStyle(el, pseudo).color, pseudo);
  expect(await color("combobox")).toBe(await color("textbox", "::placeholder"));

  // With an error, at rest and focused
  await page.getByRole("textbox").press("Enter");
  await expect(trigger(page)).toHaveAttribute("aria-invalid", "true");
  expect(await focused("combobox")).toEqual(await focused("textbox"));
});

test("a Field names it and shows its error, and the form sends the value", async ({ page }) => {
  await page.goto("/preview/select/form");
  const role = page.getByRole("combobox", { name: "Role" });
  await page.getByRole("textbox", { name: "Email" }).fill("maya@example.com");
  await page.getByRole("button", { name: "Send invite" }).click();
  await expect(role).toHaveAccessibleDescription("Pick a role.");
  await expect(role).toBeFocused();
  await role.click();
  await page.getByRole("option", { name: "Can edit" }).click();
  await expect(role).toHaveText("Can edit");
  await expect(role).not.toHaveAttribute("aria-invalid");
  expect(
    await page.locator("form").evaluate((form: HTMLFormElement) => Object.fromEntries(new FormData(form))),
  ).toEqual({ email: "maya@example.com", role: "editor" });
  await page.getByRole("button", { name: "Send invite" }).click();
  await expect(page.getByRole("status")).toHaveText("Invited maya@example.com as editor.");
});

test("shows the right label before any script runs", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/preview/select/basic");
  await expect(page.locator("[data-slot=select-value]")).toHaveText("Medium");
  await context.close();
});

test("the highlighted option stands out in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari has no high contrast mode.");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/select/basic");
  await trigger(page).focus();
  await page.keyboard.press("Enter");
  await expect(highlighted(page)).toHaveText("Medium");
  const color = (name: string) =>
    page.getByRole("option", { name }).evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await color("Medium")).not.toBe(await color("Small"));
});
