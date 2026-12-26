import { expect, test, type Locator, type Page } from "../test";
import { textContrast } from "../contrast";
import { expectFocusRing } from "../focus-ring";

/** Waits until the thumb is exactly behind an option. */
async function expectThumbBehind(option: Locator) {
  const thumb = option.locator("xpath=..").locator("[data-slot=segmented-control-thumb]");
  await expect
    .poll(async () => {
      const [a, b] = [(await thumb.boundingBox())!, (await option.boundingBox())!];
      return Math.abs(a.x - b.x) + Math.abs(a.width - b.width) + Math.abs(a.height - b.height);
    })
    .toBeLessThan(1.5);
}

const option = (page: Page, name: string) => page.getByRole("radio", { name, exact: true });

test("arrow keys move the choice, and the thumb follows", async ({ page }) => {
  await page.goto("/preview/segmented-control/basic");
  await expect(page.getByRole("radiogroup", { name: "Calendar view" })).toBeVisible();
  await expectThumbBehind(option(page, "Week"));

  await option(page, "Week").focus();
  await page.keyboard.press("ArrowRight");
  await expect(option(page, "Month")).toBeFocused();
  await expect(option(page, "Month")).toBeChecked();
  await expectThumbBehind(option(page, "Month"));

  await page.keyboard.press("ArrowRight");
  await expect(option(page, "Day")).toBeChecked();
  await page.keyboard.press("ArrowLeft");
  await expect(option(page, "Month")).toBeChecked();
  await page.keyboard.press("ArrowUp");
  await expect(option(page, "Week")).toBeChecked();
  await page.keyboard.press("ArrowDown");
  await expect(option(page, "Month")).toBeChecked();
});

test("Tab goes to the chosen option, and then out", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari only tabs to buttons when a system setting is on");
  await page.goto("/preview/segmented-control/form");
  await page.keyboard.press("Tab");
  await expect(option(page, "M")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Add to bag" })).toBeFocused();
});

test("works when the choice is kept outside", async ({ page }) => {
  await page.goto("/preview/segmented-control/controlled");
  await option(page, "Yearly").click();
  await expect(page.getByText("$108 a year")).toBeVisible();
  await expectThumbBehind(option(page, "Yearly"));
});

test("sends the choice with a form", async ({ page }) => {
  await page.goto("/preview/segmented-control/form");
  await expect(page.getByRole("radiogroup", { name: "T-shirt size" })).toBeVisible();
  await option(page, "XL").click();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await expect(page.getByRole("status")).toHaveText("Added one in size XL.");
});

test("disabled options can't be chosen", async ({ page }) => {
  await page.goto("/preview/segmented-control/disabled");
  await option(page, "Imperial").click({ force: true });
  await expect(option(page, "Metric")).toBeChecked();
  await option(page, "Locker").click({ force: true });
  await expect(option(page, "Home")).toBeChecked();
  await option(page, "Store").click();
  await page.keyboard.press("ArrowRight");
  await expect(option(page, "Home")).toBeChecked();
});

test("the thumb is in the right place on a right to left page", async ({ page }) => {
  await page.goto("/preview/segmented-control/basic");
  await page.evaluate(() => document.documentElement.setAttribute("dir", "rtl"));
  await option(page, "Day").click();
  await expectThumbBehind(option(page, "Day"));
});

test("labels of different lengths stay inside their options", async ({ page }) => {
  await page.goto("/preview/segmented-control/form");
  const setLabel = (from: string, to: string) =>
    option(page, from).evaluate((el, to) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      walker.nextNode()!.nodeValue = to;
    }, to);
  const expectInside = async () => {
    for (const radio of await page.getByRole("radio").all()) {
      const spill = await radio.evaluate((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const [text, box] = [range.getBoundingClientRect(), el.getBoundingClientRect()];
        return Math.max(box.left - text.left, text.right - box.right);
      });
      expect(spill).toBeLessThanOrEqual(0);
    }
    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(sideways).toBe(0);
  };

  // Next to each other on one line
  await setLabel("S", "All");
  await setLabel("M", "Published by you");
  await option(page, "Published by you").click();
  await expectThumbBehind(option(page, "Published by you"));
  await expectInside();
  expect((await page.getByRole("radiogroup").boundingBox())!.height).toBe(40);

  // On more lines when there is no room
  await page.setViewportSize({ width: 320, height: 640 });
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  await expect(page.getByRole("radiogroup")).toHaveAttribute("data-tight");
  await expectThumbBehind(option(page, "Published by you"));
  await expectInside();

  // And back
  await page.setViewportSize({ width: 1000, height: 640 });
  await expect(page.getByRole("radiogroup")).not.toHaveAttribute("data-tight");
});

test("shows the focus ring, and text is at least 4.5:1", async ({ page }) => {
  await page.goto("/preview/segmented-control/basic");
  await expectFocusRing(option(page, "Week"));
  expect.soft(await textContrast(option(page, "Week")), "chosen").toBeGreaterThanOrEqual(4.5);
  expect.soft(await textContrast(option(page, "Month")), "not chosen").toBeGreaterThanOrEqual(4.5);
});

test("reduced motion turns the sliding off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/preview/segmented-control/basic");
  const thumb = page.locator("[data-slot=segmented-control-thumb]");
  await expect(thumb).toHaveAttribute("data-ready");
  await expect(thumb).toHaveCSS("transition-property", "none");
});

test("the choice is clear in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Playwright can't force colors in WebKit");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/segmented-control/basic");
  const system = await page.evaluate(() => {
    const el = document.body.appendChild(document.createElement("i"));
    el.style.cssText = "forced-color-adjust: none; background: Highlight; color: HighlightText";
    const { backgroundColor, color } = getComputedStyle(el);
    return { backgroundColor, color };
  });
  await expect(page.locator("[data-slot=segmented-control-thumb]")).toHaveCSS(
    "background-color",
    system.backgroundColor,
  );
  await expect(option(page, "Week")).toHaveCSS("color", system.color);
  await expect(option(page, "Day")).not.toHaveCSS("color", system.color);
});
