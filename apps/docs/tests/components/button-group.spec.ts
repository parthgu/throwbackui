import { expect, test, type Locator } from "../test";
import { tokenColor } from "../focus-ring";

const box = async (target: Locator) => (await target.boundingBox())!;

/** The color of one pixel, as [red, green, blue]. */
async function pixel(target: Locator, x: number, y: number) {
  const png = await target.page().screenshot({ clip: { x, y, width: 1, height: 1 } });
  return target.evaluate(async (_, png) => {
    const image = new Image();
    image.src = `data:image/png;base64,${png}`;
    await image.decode();
    const context = document.createElement("canvas").getContext("2d")!;
    context.drawImage(image, 0, 0);
    const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
    return [red, green, blue];
  }, png.toString("base64"));
}

const corners = (target: Locator) =>
  target.evaluate((el) => {
    const { borderStartStartRadius, borderStartEndRadius, borderEndEndRadius, borderEndStartRadius } =
      getComputedStyle(el);
    return [borderStartStartRadius, borderStartEndRadius, borderEndEndRadius, borderEndStartRadius].map(
      (radius) => parseFloat(radius) > 0,
    );
  });

test("neighbors share one edge, and only the outer corners are round", async ({ page }) => {
  await page.goto("/preview/button-group/basic");
  const [first, middle, last] = [0, 1, 2].map((at) => page.getByRole("button").nth(at)) as [Locator, Locator, Locator];
  const [a, b] = [await box(first), await box(middle)];
  expect(b.x).toBeCloseTo(a.x + a.width - 1, 1);
  expect(await corners(first)).toEqual([true, false, false, true]);
  expect(await corners(middle)).toEqual([false, false, false, false]);
  expect(await corners(last)).toEqual([false, true, true, false]);

  // Base UI adds hidden elements like this one next to a trigger while its popup is open.
  await last.evaluate((el) => el.after(document.createElement("span")));
  expect(await corners(last)).toEqual([false, true, true, false]);
});

test("a vertical group is round at the top and bottom", async ({ page }) => {
  await page.goto("/preview/button-group/vertical");
  const group = page.getByRole("group", { name: "Map view" });
  expect(await corners(group.getByRole("button").first())).toEqual([true, true, false, false]);
  expect(await corners(group.getByRole("button").last())).toEqual([false, false, true, true]);
  const [a, b] = [await box(group.getByRole("button").first()), await box(group.getByRole("button").nth(1))];
  expect(b.y).toBeCloseTo(a.y + a.height - 1, 1);
});

test("the focus ring of a middle button is above both neighbors", async ({ page }) => {
  await page.goto("/preview/button-group/basic");
  const middle = page.getByRole("button", { name: "Forward" });
  await page.getByRole("button", { name: "Reply" }).focus();
  await page.keyboard.press("Tab");
  // Safari only tabs to buttons when a system setting is on.
  await middle.focus();
  const ring = (await tokenColor(page, "--tb-ring")).match(/\d+/g)!.map(Number);
  const { x, y, width, height } = await box(middle);
  for (const at of [x - 4.5, x + width + 3.5]) {
    expect(await pixel(middle, Math.floor(at), Math.round(y + height / 2))).toEqual(ring);
  }
});

test("a pressed button doesn't pull away from its neighbors", async ({ page }) => {
  await page.goto("/preview/button-group/basic");
  const middle = page.getByRole("button", { name: "Forward" });
  const before = await box(middle);
  await middle.hover();
  await page.mouse.down();
  await page.waitForTimeout(200);
  expect(await box(middle)).toEqual(before);
});

test("an input is as high as its button, and gives way on a small screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/preview/button-group/input");
  const group = page.getByRole("group", { name: "Newsletter" });
  const [input, button] = [await box(group.getByRole("textbox")), await box(group.getByRole("button"))];
  expect([input.y, input.height]).toEqual([button.y, button.height]);
  expect(button.x + button.width).toBeLessThanOrEqual(300);
  expect(await corners(group.getByRole("textbox"))).toEqual([true, false, false, true]);
});
