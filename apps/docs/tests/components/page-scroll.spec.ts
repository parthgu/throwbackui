import { expect, test } from "../test";

// A box in the page passes the wheel on when it can't scroll any further, as a browser does by itself.
const boxes = [
  ["command", "[data-slot=command-list]"],
  ["message-scroller", "[data-slot=message-scroller-viewport]"],
  ["prompt-input", "[data-slot=prompt-input-textarea]"],
  ["scroll-area", "[data-slot=scroll-area-viewport]"],
  ["sidebar", "[data-slot=sidebar-content]"],
  ["textarea", "[data-slot=textarea]"],
] as const;

for (const [component, selector] of boxes) {
  test(`the page scrolls on at the end of a box: ${component}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/docs/components/${component}`);
    const box = page.locator(selector).filter({ visible: true }).first();
    // Room above and below, so the page can scroll in both directions.
    await page.addStyleTag({ content: "body { padding-block: 100vh }" });

    // Chromium also holds the page in a box that has nothing to scroll, so both are tested.
    for (const height of ["", "80px"]) {
      await box.evaluate((element, height) => {
        element.style.flex = height && "none";
        element.style.minHeight = element.style.height = height;
        if (height && element instanceof HTMLTextAreaElement) element.value = "One more line\n".repeat(20);
      }, height);
      if (height) expect(await box.evaluate((element) => element.scrollHeight - element.clientHeight)).toBeGreaterThan(0);

      for (const [end, by] of [["bottom", 120], ["top", -120]] as const) {
        await box.evaluate((element, by) => {
          element.scrollIntoView({ block: "center", behavior: "instant" });
          element.scrollTop = by > 0 ? element.scrollHeight : 0;
        }, by);
        await box.hover();
        const before = await page.evaluate(() => scrollY);
        await page.mouse.wheel(0, by);
        const moved = async () => ((await page.evaluate(() => scrollY)) - before) / by;
        await expect.poll(moved, `${height ? "scrolls" : "as it is"}, ${end}`).toBeGreaterThan(0.5);
      }
    }
  });
}
