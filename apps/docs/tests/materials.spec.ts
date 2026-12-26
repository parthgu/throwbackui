import { expect, test } from "./test";

test("nothing shows through a material", async ({ page }) => {
  await page.goto("/docs/handbook/materials");
  const shapes = page.locator("ul.tb-dots > li > span:first-child > span");
  await expect(shapes).toHaveCount(7);
  await shapes.last().scrollIntoViewIfNeeded();

  const middles = async () => {
    const shots: Buffer[] = [];
    for (const shape of await shapes.all()) {
      const { x, y, width, height } = (await shape.boundingBox())!;
      const clip = { x: x + width / 4, y: y + height / 4, width: width / 2, height: height / 2 };
      shots.push(await page.screenshot({ clip }));
    }
    return shots;
  };

  const onGray = await middles();
  await page.addStyleTag({ content: "ul.tb-dots { background: black !important }" });
  const onBlack = await middles();
  for (const [index, shot] of onGray.entries()) {
    expect.soft(shot.equals(onBlack[index]!), (await shapes.nth(index).getAttribute("class"))!).toBe(true);
  }
});
