import { expect, test } from "../test";
import { edgeContrast } from "../contrast";
import { openEarly } from "../early";
import { expectFocusRing } from "../focus-ring";

test("every key changes the number", async ({ page }) => {
  await page.goto("/preview/number-field/format");
  const weight = page.getByRole("textbox", { name: "Weight" });
  await weight.focus();
  for (const [key, value] of [
    ["ArrowUp", "3 kg"],
    ["ArrowDown", "2.5 kg"],
    ["Shift+ArrowUp", "12.5 kg"],
    ["Alt+ArrowDown", "12.4 kg"],
    ["Home", "0 kg"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(weight, key).toHaveValue(value);
  }
  await page.goto("/preview/number-field/basic");
  await page.getByRole("textbox", { name: "Guests" }).focus();
  await page.keyboard.press("End");
  await expect(page.getByRole("textbox", { name: "Guests" })).toHaveValue("12");
});

test("the buttons change the number and stop at the limits", async ({ page }) => {
  await page.goto("/preview/number-field/basic");
  const guests = page.getByRole("textbox", { name: "Guests" });
  const [less, more] = [page.getByRole("button", { name: "Decrease" }), page.getByRole("button", { name: "Increase" })];
  await more.click();
  await expect(guests).toHaveValue("3");
  await less.click();
  await less.click();
  await expect(guests).toHaveValue("1");
  await expect(less).toBeDisabled();
  await guests.fill("40");
  await guests.blur();
  await expect(guests).toHaveValue("12");
  await expect(more).toBeDisabled();
});

test("a form asks for a number, gets it without formatting, and can be reset", async ({ page }) => {
  await page.goto("/preview/number-field/form");
  const seats = page.getByRole("textbox", { name: "Seats" });
  await page.getByRole("button", { name: "Order" }).click();
  await expect(seats).toBeFocused();
  await expect(seats).toHaveAccessibleDescription(/Enter the number of seats/);
  await page.keyboard.type("8");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Ordered 8 seats.");
  await page.locator("form").evaluate((form: HTMLFormElement) => form.reset());
  await expect(seats).toHaveValue("");
});

test("dragging the label changes the number", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Dragging locks the pointer, which only works in a test in Chromium.");
  await page.goto("/preview/number-field/scrub");
  const label = (await page.getByText("Width").boundingBox())!;
  await page.mouse.move(label.x + 10, label.y + 10);
  await page.mouse.down();
  await page.mouse.move(label.x + 50, label.y + 10, { steps: 10 });
  await page.mouse.up();
  const value = Number(await page.getByRole("textbox", { name: "Width" }).inputValue());
  expect(value).toBeGreaterThan(125);
});

test("a number typed before the page is ready is kept", async ({ page }) => {
  const ready = await openEarly(page, "/preview/number-field/basic");
  const guests = page.getByRole("textbox", { name: "Guests" });
  await guests.fill("7");
  await ready();
  await expect(guests).toHaveValue("7");
  await page.getByRole("button", { name: "Increase" }).click();
  await expect(guests).toHaveValue("8");
});

test("a number typed early is corrected when the user has already left", async ({ page }) => {
  const ready = await openEarly(page, "/preview/number-field/basic");
  const guests = page.getByRole("textbox", { name: "Guests" });
  await guests.fill("40");
  await guests.blur();
  await ready();
  await expect(guests).toHaveValue("12");
  await expect(guests).not.toBeFocused();
});

test("shows the focus ring, and its edges are at least 3:1, also when disabled", async ({ page }) => {
  await page.goto("/preview/number-field/basic");
  await expectFocusRing(page.getByRole("textbox"));
  for (const example of ["basic", "flat", "disabled"]) {
    await page.goto(`/preview/number-field/${example}`);
    expect(await edgeContrast(page.locator("[data-slot=number-field-group]").first()), example).toBeGreaterThanOrEqual(3);
  }
});
