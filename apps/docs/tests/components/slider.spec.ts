import { expect, test } from "../test";
import { edgeContrast } from "../contrast";

// The groove is thin, so measure its edge at three times the size.
test.use({ deviceScaleFactor: 3 });

test("every key moves the handle", async ({ page }) => {
  await page.goto("/preview/slider/basic");
  const handle = page.getByRole("slider", { name: "Volume" });
  await handle.focus();
  for (const [key, value] of [
    ["ArrowRight", "61"],
    ["ArrowUp", "62"],
    ["ArrowLeft", "61"],
    ["ArrowDown", "60"],
    ["PageUp", "70"],
    ["PageDown", "60"],
    ["Shift+ArrowRight", "70"],
    ["Home", "0"],
    ["End", "100"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(handle, key).toHaveValue(value);
  }
});

test("drags, and a press on the groove moves the handle there", async ({ page }) => {
  await page.goto("/preview/slider/basic");
  const handle = page.getByRole("slider");
  const groove = (await page.locator("[data-slot=slider-control]").boundingBox())!;
  const y = groove.y + groove.height / 2;
  await page.mouse.click(groove.x + groove.width / 4, y);
  await expect.poll(async () => Number(await handle.inputValue())).toBeCloseTo(23, -1);

  const thumb = (await page.locator("[data-slot=slider-thumb]").boundingBox())!;
  await page.mouse.move(thumb.x + 12, y);
  await page.mouse.down();
  await page.mouse.move(groove.x + groove.width + 50, y, { steps: 5 });
  await page.mouse.up();
  await expect(handle).toHaveValue("100");
  // The handle stays inside the groove at the end.
  const end = (await page.locator("[data-slot=slider-thumb]").boundingBox())!;
  expect(Math.round(end.x + end.width)).toBe(Math.round(groove.x + groove.width));
});

test("a value next to it follows, and is read out in its unit", async ({ page }) => {
  await page.goto("/preview/slider/value");
  const handle = page.getByRole("slider", { name: "Zoom" });
  await expect(handle).toHaveAttribute("aria-valuetext", "125%");
  await handle.focus();
  await page.keyboard.press("ArrowRight");
  await expect(handle).toHaveAttribute("aria-valuetext", "130%");
  await expect(page.getByText("130%")).toBeVisible();
});

test("the handles of a range have their own names and keep their distance", async ({ page, browserName }) => {
  await page.goto("/preview/slider/range");
  await expect(page.getByRole("group", { name: "Price per night" })).toBeVisible();
  const lowest = page.getByRole("slider", { name: "Lowest price" });
  const highest = page.getByRole("slider", { name: "Highest price" });
  await lowest.focus();
  await page.keyboard.press("End");
  await expect(lowest).toHaveValue("200");
  await expect(page.getByText("$200 to $220")).toBeVisible();
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(highest).toBeFocused();
  await page.keyboard.press("End");
  await expect(highest).toHaveValue("400");
});

test("the groove has a 3:1 edge, and each handle is at least 24 px", async ({ page }) => {
  await page.goto("/preview/slider/range");
  expect(await edgeContrast(page.locator("[data-slot=slider-track]"))).toBeGreaterThanOrEqual(3);
  for (const thumb of await page.locator("[data-slot=slider-thumb]").all()) {
    const { width, height } = (await thumb.boundingBox())!;
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  }
  await page.goto("/preview/slider/basic");
  expect(await edgeContrast(page.locator("[data-slot=slider-range]"))).toBeGreaterThanOrEqual(3);
});

test("a vertical slider goes up with the up key", async ({ page }) => {
  await page.goto("/preview/slider/vertical");
  const handle = page.getByRole("slider", { name: "Bass" });
  const thumb = page.locator("[data-slot=slider-thumb]").first();
  const before = (await thumb.boundingBox())!;
  await handle.focus();
  await page.keyboard.press("PageUp");
  await expect(handle).toHaveValue("80");
  expect((await thumb.boundingBox())!.y).toBeLessThan(before.y);
});

test("a Field names the handle, and the form sends its value", async ({ page, browserName }) => {
  await page.goto("/preview/slider/form");
  const handle = page.getByRole("slider", { name: "Remind me early" });
  // Safari doesn't focus a range input when its label is pressed.
  if (browserName === "webkit") await handle.focus();
  else await page.getByText("Remind me early").click();
  await expect(handle).toBeFocused();
  await page.keyboard.press("ArrowRight");
  expect(
    await page.locator("form").evaluate((form: HTMLFormElement) => [...new FormData(form).entries()]),
  ).toEqual([["minutes", "20"]]);
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("status")).toHaveText("Reminds you 20 minutes before.");
});
