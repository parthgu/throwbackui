import { expect, test, type Page } from "../test";
import { edgeContrast } from "../contrast";
import { openEarly } from "../early";
import { expectFocusRing } from "../focus-ring";

const slots = (page: Page) => page.locator("[data-slot=input-otp-slot]");
const code = (page: Page) =>
  slots(page).evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value || "_").join(""));

test("typing moves on, and every key works", async ({ page }) => {
  await page.goto("/preview/input-otp/basic");
  await slots(page).first().focus();
  await page.keyboard.type("12a34");
  expect(await code(page)).toBe("1234__");
  await expect(slots(page).nth(4)).toBeFocused();
  await page.keyboard.press("Backspace");
  expect(await code(page)).toBe("123___");
  await page.keyboard.press("Home");
  await expect(slots(page).first()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(slots(page).nth(1)).toBeFocused();
  await page.keyboard.press("Delete");
  expect(await code(page)).toBe("13____");
  await page.keyboard.press("ArrowLeft");
  await expect(slots(page).first()).toBeFocused();
  await page.keyboard.press("End");
  await expect(slots(page).nth(2)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("[data-slot=input-otp-slot]:focus")).toHaveCount(0);
});

test("the slots are named by the label and by their position", async ({ page }) => {
  await page.goto("/preview/input-otp/basic");
  await expect(page.getByRole("group", { name: "Code" })).toBeVisible();
  await expect(slots(page).first()).toHaveAccessibleName("Code");
  await expect(slots(page).first()).toHaveAccessibleDescription("We sent it to your phone.");
  await expect(slots(page).nth(1)).toHaveAccessibleName("Character 2 of 6");
  await page.goto("/preview/input-otp/separator");
  await expect(slots(page).first()).toHaveAccessibleName("Code from your app");
});

test("a form gets the whole code, shows what is wrong, and can be reset", async ({ page }) => {
  await page.goto("/preview/input-otp/form");
  const submit = page.getByRole("button", { name: "Unlock" });
  await submit.click();
  await expect(page.getByText("Enter all 4 digits.")).toBeVisible();
  await expect(page.getByText("That PIN is wrong. Try again.")).toBeHidden();
  await expect(slots(page).first()).toHaveAttribute("aria-invalid", "true");
  await expect(slots(page).first()).toBeFocused();
  await page.keyboard.type("1111");
  await submit.click();
  await expect(page.getByText("That PIN is wrong. Try again.")).toBeVisible();
  await expect(slots(page).first()).toHaveAttribute("aria-invalid", "true");
  await slots(page).first().focus();
  await page.keyboard.type("2468");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Unlocked");
  await page.locator("form").evaluate((form: HTMLFormElement) => form.reset());
  await expect.poll(() => code(page)).toBe("____");
});

test("a pasted code fills the slots, in capitals if asked", async ({ page }) => {
  await page.goto("/preview/input-otp/letters");
  await slots(page).first().evaluate((input) => {
    const clipboardData = new DataTransfer();
    clipboardData.setData("text/plain", "ab-3 cd");
    const paste = new ClipboardEvent("paste", { bubbles: true, cancelable: true });
    // Firefox ignores this in the constructor.
    Object.defineProperty(paste, "clipboardData", { value: clipboardData });
    input.dispatchEvent(paste);
  });
  await expect.poll(() => code(page)).toBe("AB3CD");
});

test("a code typed or filled in before the page is ready is kept", async ({ page }) => {
  const ready = await openEarly(page, "/preview/input-otp/basic");
  await slots(page).first().fill("123456");
  await ready();
  await expect.poll(() => code(page)).toBe("123456");
  await expect(slots(page).nth(5)).toBeFocused();
});

test("shows the focus ring, and its edges are at least 3:1", async ({ page }) => {
  await page.goto("/preview/input-otp/basic");
  await expectFocusRing(slots(page).first());
  expect(await edgeContrast(slots(page).nth(3))).toBeGreaterThanOrEqual(3);
  await page.goto("/preview/input-otp/disabled");
  expect(await edgeContrast(slots(page).first())).toBeGreaterThanOrEqual(3);
});

test("a code that is too short or wrong says so in the slot that has focus", async ({ page }) => {
  await page.goto("/preview/input-otp/form");
  const slots = page.locator("[data-slot=input-otp-slot]");
  await expect(slots.first()).toHaveAccessibleDescription("In this example it is 2468.");
  await slots.first().focus();
  await page.keyboard.type("12");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Enter all 4 digits.")).toBeVisible();
  await expect(slots.first()).toBeFocused();
  await expect(slots.first()).toHaveAccessibleDescription(/Enter all 4 digits\./);
  await page.keyboard.type("1111");
  await page.keyboard.press("Enter");
  await expect(page.locator("[data-slot=field-error][role=alert]")).toHaveText("That PIN is wrong. Try again.");
  await expect(page.locator("[data-slot=input-otp-slot]:focus")).toHaveAccessibleDescription(/That PIN is wrong/);
});
