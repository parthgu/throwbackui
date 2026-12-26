import { expect, test } from "../test";

test("a picture that comes first touches the edges and follows the corners", async ({ page }) => {
  await page.goto("/preview/card/image");
  const card = page.locator("[data-slot=card]");
  const [outer, inner] = [(await card.boundingBox())!, (await card.getByRole("img").boundingBox())!];
  // One pixel of border on each side
  expect(inner.x - outer.x).toBeCloseTo(1, 0);
  expect(inner.y - outer.y).toBeCloseTo(1, 0);
  expect(outer.width - inner.width).toBeCloseTo(2, 0);
  // The corner of the picture is cut off, so it has the color of the page.
  const pixel = (x: number, y: number) =>
    page.screenshot({ clip: { x: Math.round(x), y: Math.round(y), width: 1, height: 1 } });
  const corner = await pixel(outer.x + 3, outer.y + 3);
  expect(corner.equals(await pixel(outer.x - 5, outer.y - 5))).toBe(true);
  expect(corner.equals(await pixel(outer.x + 30, outer.y + 3))).toBe(false);
});

test("is flat: no shadow and no gradient", async ({ page }) => {
  await page.goto("/preview/card/basic");
  const card = page.locator("[data-slot=card]");
  await expect(card).toHaveCSS("box-shadow", "none");
  await expect(card).toHaveCSS("background-image", "none");
});

test("cards next to each other are equally tall, with their buttons in line", async ({ page }) => {
  await page.goto("/preview/card/pricing");
  const buttons = page.getByRole("button");
  const [one, two] = [(await buttons.nth(0).boundingBox())!, (await buttons.nth(1).boundingBox())!];
  expect(one.y).toBeCloseTo(two.y, 0);
});

test("the action never squeezes the title out", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/preview/badge/in-card");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  const { width } = (await page.locator("[data-slot=card-title]").boundingBox())!;
  expect(width).toBeGreaterThan(130);
});

test("the button in the footer submits the form around the card", async ({ page }) => {
  await page.goto("/preview/card/settings");
  await page.getByRole("textbox", { name: "Name" }).fill("Harbor");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("status")).toHaveText("Saved");
});
