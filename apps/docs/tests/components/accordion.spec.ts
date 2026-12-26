import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";

test("keyboard: Enter, Space and Tab", async ({ page, browserName }) => {
  await page.goto("/preview/accordion/basic");
  const trigger = (name: string) => page.getByRole("button", { name });
  await trigger("Returns").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("region", { name: "Returns" })).toBeVisible();
  await expect(trigger("Delivery")).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Space");
  await expect(trigger("Returns")).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("region")).toHaveCount(0);
  if (browserName !== "webkit") {
    await page.keyboard.press("Tab");
    await expect(trigger("Care")).toBeFocused();
  }
});

test("opens to its full height, and at once with reduced motion", async ({ page }) => {
  await page.goto("/preview/accordion/disabled");
  const [panel, trigger] = [page.getByRole("region"), page.getByRole("button", { name: "Members" })];
  const running = () => panel.evaluate((el) => el.getAnimations().length);
  await trigger.click();
  // At first it has no height, and nothing moves yet.
  await expect.poll(() => panel.evaluate((el) => el.clientHeight === el.scrollHeight)).toBe(true);
  const height = await panel.evaluate((el) => el.clientHeight);
  expect(height).toBeGreaterThan(30);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await trigger.click();
  // The first frame still has no height.
  await panel.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  expect(await running()).toBe(0);
  expect(await panel.evaluate((el) => el.clientHeight)).toBe(height);
});

test("rows are at least 40 px high", async ({ page }) => {
  await page.goto("/preview/accordion/questions");
  const heights = await page.getByRole("button").evaluateAll((rows) => rows.map((row) => row.clientHeight));
  expect(Math.min(...heights)).toBeGreaterThanOrEqual(40);
});

test("the browser's search opens the answer it finds", async ({ page }) => {
  await page.goto("/preview/accordion/questions");
  const supported = await page.evaluate(() => "onbeforematch" in document.body);
  const answer = page.getByText("You can download them for 60 days.");
  await expect(answer).toBeAttached();
  await expect(answer).not.toBeInViewport();
  test.skip(!supported, "This browser can't search closed text.");

  // What the browser does when its search finds a match in here.
  await expect(page.locator("[hidden=until-found]")).toHaveCount(4);
  await answer.evaluate((el) =>
    el.closest("[hidden]")!.dispatchEvent(new Event("beforematch", { bubbles: true })),
  );
  await expect(page.getByRole("button", { name: /my files/ })).toHaveAttribute("aria-expanded", "true");
  await expect(answer).toBeInViewport();
  // The example is meant to sit under a heading of level 2, which its own page doesn't have.
  const axe = new AxeBuilder({ page }).disableRules("heading-order");
  expect((await axe.analyze()).violations).toEqual([]);
});
