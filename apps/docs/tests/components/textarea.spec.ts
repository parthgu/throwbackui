import { expect, test } from "../test";
import { edgeContrast } from "../contrast";

test("grows with its text, and never gets smaller than its rows", async ({ page }) => {
  await page.goto("/preview/textarea/basic");
  const box = page.getByRole("textbox", { name: "Message" });
  const height = async () => (await box.boundingBox())!.height;
  const start = await height();
  // Three lines of 24 px, and the same space above and below as in Input
  expect(start).toBeCloseTo(88, 0);
  await box.fill("One\nTwo\nThree\nFour\nFive");
  if (await page.evaluate(() => CSS.supports("field-sizing", "content"))) {
    expect(await height()).toBeCloseTo(136, 0);
  }
  await box.fill("");
  expect(await height()).toBeCloseTo(start, 0);
});

test("one row is as high as Input, and max-h makes it scroll", async ({ page }) => {
  await page.goto("/preview/textarea/height");
  const note = page.getByRole("textbox", { name: "Starts as one line" });
  expect((await note.boundingBox())!.height).toBeCloseTo(40, 0);
  const summary = page.getByRole("textbox", { name: "Stops growing after five lines" });
  expect((await summary.boundingBox())!.height).toBeLessThanOrEqual(136);
  expect(await summary.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
});

test("has a clear edge at rest and with an error, and Tab leaves it", async ({ page, browserName }) => {
  await page.goto("/preview/textarea/states");
  const refund = page.getByRole("textbox", { name: "Reason for the refund" });
  expect(await edgeContrast(refund)).toBeGreaterThanOrEqual(3);
  await expect(refund).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("textbox", { name: "Contract notes" })).toBeDisabled();

  await page.goto("/preview/textarea/height");
  const note = page.getByRole("textbox", { name: "Starts as one line" });
  expect(await edgeContrast(note)).toBeGreaterThanOrEqual(3);
  await note.focus();
  await page.keyboard.type("One");
  await page.keyboard.press("Enter");
  await page.keyboard.type("Two");
  await expect(note).toHaveValue("One\nTwo");
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(note).not.toBeFocused();
});
