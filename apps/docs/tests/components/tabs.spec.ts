import { expect, test, type Locator, type Page } from "../test";

const tab = (page: Page, name: string) => page.getByRole("tab", { name });
const box = async (target: Locator) => (await target.boundingBox())!;

/** The tab and its focus ring of 2 px are inside the scrolling list. */
async function expectInView(page: Page, name: string) {
  const list = page.getByRole("tablist");
  await expect
    .poll(async () => {
      const [outer, inner] = [await box(list), await box(tab(page, name))];
      return inner.x - 2 >= outer.x + 1 && inner.x + inner.width + 2 <= outer.x + outer.width - 1;
    })
    .toBe(true);
}

/**
 * Wait until nothing moves before measuring where to press. The list glides to the chosen tab, and
 * until the next frame the old panel is still there, which moves a centered page up.
 */
async function expectStill(page: Page, name: string) {
  await expect(page.locator("[data-slot=tabs-content]")).toHaveCount(1);
  let last = "";
  await expect
    .poll(
      async () => {
        const before = last;
        last = JSON.stringify(await box(tab(page, name)));
        return before === last;
      },
      { intervals: [150] },
    )
    .toBe(true);
}

test("keyboard: arrow keys, Home, End, Enter, Space and Tab", async ({ page, browserName }) => {
  await page.goto("/preview/tabs/basic");
  await tab(page, "Details").focus();
  await page.keyboard.press("ArrowRight");
  await expect(tab(page, "Shipping")).toBeFocused();
  // Moving is not choosing.
  await expect(tab(page, "Details")).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tabpanel", { name: "Shipping" })).toBeVisible();
  await page.keyboard.press("End");
  await expect(tab(page, "Returns")).toBeFocused();
  await page.keyboard.press("Space");
  await expect(page.getByRole("tabpanel", { name: "Returns" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(tab(page, "Details")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(tab(page, "Returns")).toBeFocused();
  await page.keyboard.press("Home");
  await expect(tab(page, "Details")).toBeFocused();
  await page.keyboard.press("End");
  if (browserName !== "webkit") {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("tabpanel", { name: "Returns" })).toBeFocused();
  }
});

test("the up and down keys move through vertical tabs", async ({ page }) => {
  await page.goto("/preview/tabs/vertical");
  await tab(page, "Profile").focus();
  await page.keyboard.press("ArrowDown");
  await expect(tab(page, "Alerts")).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(tab(page, "Profile")).toBeFocused();
});

for (const example of ["basic", "line", "vertical"]) {
  test(`${example}: the server draws the same picture as the browser`, async ({ page, browser, baseURL }) => {
    // Without scripts, the page is always in the light theme.
    await page.emulateMedia({ colorScheme: "light" });
    const still = await browser.newPage({ javaScriptEnabled: false, baseURL });
    const shots = [];
    for (const one of [still, page]) {
      await one.goto(`/preview/tabs/${example}`);
      await one.waitForLoadState("networkidle");
      shots.push(await one.getByRole("tablist").screenshot());
    }
    // Before the mark is measured, and after.
    expect(await still.locator("[data-slot=tabs-indicator]").isVisible()).toBe(false);
    expect(await page.locator("[data-slot=tabs-indicator]").isVisible()).toBe(true);
    expect(await different(page, shots[0]!, shots[1]!)).toBeLessThanOrEqual(8);
    await still.close();
  });
}

/** How many pixels are clearly different. The ends of the 2 px line can be rounded either way. */
function different(page: Page, one: Buffer, two: Buffer) {
  return page.evaluate(
    async (pngs) => {
      const [a, b] = await Promise.all(
        pngs.map(async (png) => {
          const image = new Image();
          image.src = `data:image/png;base64,${png}`;
          await image.decode();
          const canvas = Object.assign(document.createElement("canvas"), {
            width: image.width,
            height: image.height,
          });
          const context = canvas.getContext("2d")!;
          context.drawImage(image, 0, 0);
          return context.getImageData(0, 0, image.width, image.height).data;
        }),
      );
      let count = 0;
      for (let at = 0; at < a!.length; at += 4) if (Math.abs(a![at]! - b![at]!) > 24) count++;
      return count;
    },
    [one.toString("base64"), two.toString("base64")],
  );
}

test("many tabs scroll in their own box, with the chosen one in view", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto("/preview/tabs/many");
  await expectInView(page, "May");
  expect(await page.evaluate(() => scrollY)).toBe(0);

  await tab(page, "May").focus();
  await page.keyboard.press("End");
  await expectInView(page, "August");
  await page.keyboard.press("Home");
  await expectInView(page, "January");

  // The next tab is always partly in view, so it can be pressed.
  await page.keyboard.press("Enter");
  await expect(tab(page, "January")).toHaveAttribute("aria-selected", "true");
  for (const name of ["February", "March", "April"]) {
    await expectStill(page, name);
    const [list, next] = [await box(page.getByRole("tablist")), await box(tab(page, name))];
    expect(next.x).toBeLessThan(list.x + list.width - 24);
    await page.mouse.click(Math.max(next.x, list.x) + 12, next.y + next.height / 2);
    await expect(tab(page, name)).toHaveAttribute("aria-selected", "true");
    await expectInView(page, name);
  }
});

test("the thumb sits exactly on the chosen tab, also from right to left", async ({ page }) => {
  await page.goto("/preview/tabs/basic");
  for (const dir of ["ltr", "rtl"]) {
    await page.evaluate((dir) => (document.documentElement.dir = dir), dir);
    for (const name of ["Returns", "Shipping"]) {
      await tab(page, name).click();
      const thumb = page.locator("[data-slot=tabs-indicator]");
      await expect
        .poll(async () => {
          const [a, b] = [await box(thumb), await box(tab(page, name))];
          return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.width - b.width));
        })
        .toBeLessThan(0.6);
    }
  }
});

test("nothing slides when the person prefers reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/preview/tabs/basic");
  await tab(page, "Returns").click();
  const running = await page.getByRole("tablist").evaluate((el) => el.getAnimations({ subtree: true }).length);
  expect(running).toBe(0);
});
