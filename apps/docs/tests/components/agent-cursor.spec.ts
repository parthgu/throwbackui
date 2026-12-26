import { expect, test } from "../test";

test("points at an element, and clicks go through it", async ({ page }) => {
  await page.goto("/preview/agent-cursor/target");
  const list = (await page.getByRole("list").boundingBox())!;
  await page.getByRole("button", { name: "Task 3" }).click();
  const row = (await page.getByRole("listitem").nth(2).boundingBox())!;
  const pointer = page.locator("[data-slot=agent-cursor] > div");
  await expect.poll(async () => Math.round((await pointer.boundingBox())!.x)).toBe(Math.round(row.x + row.width / 2));
  await expect.poll(async () => Math.abs((await pointer.boundingBox())!.y - (row.y + row.height / 2))).toBeLessThan(1.5);
  const hit = await page.evaluate(([x, y]) => !!document.elementFromPoint(x!, y!)?.closest("[data-slot=agent-cursor]"), [list.x + list.width / 2, row.y + row.height / 2 + 2]);
  expect(hit).toBe(false);
});

test("the label stays inside the container at its edges", async ({ page }) => {
  await page.goto("/preview/agent-cursor/variants");
  const cursor = page.locator("[data-slot=agent-cursor]").first();
  await cursor.evaluate((el) => {
    el.style.setProperty("--x", "98cqw");
    el.style.setProperty("--y", "96cqh");
  });
  const area = (await cursor.boundingBox())!;
  const label = cursor.locator("[data-slot=agent-cursor-label]");
  await expect.poll(async () => {
    const box = (await label.boundingBox())!;
    return box.x > area.x + area.width / 2 && box.x + box.width <= area.x + area.width && box.y + box.height <= area.y + area.height;
  }).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
