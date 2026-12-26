import { expect, test, type Page } from "../test";

/** Opens the basic example with its picture swapped for one that comes from the network. */
async function openWithPicture(page: Page, respond: () => Promise<{ status: number; body?: string }>) {
  await page.route("**/preview/avatar/basic", async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replaceAll(/data:image\/svg\+xml,[^"\\]*/g, "/maya.svg");
    await route.fulfill({ response, body });
  });
  await page.route("**/maya.svg", async (route) => {
    await route.fulfill({ contentType: "image/svg+xml", ...(await respond()) });
  });
  await page.goto("/preview/avatar/basic", { waitUntil: "commit" });
}
const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><path d="M0 0h48v48H0z"/></svg>';

test("the initials wait for a moment, and leave when the picture is there", async ({ page, browserName }) => {
  let send = () => {};
  const ready = new Promise<void>((resolve) => (send = resolve));
  await openWithPicture(page, async () => {
    await ready;
    return { status: 200, body: svg };
  });
  const initials = page.getByText("MR", { exact: true });
  await initials.waitFor({ state: "attached" });
  await expect(initials).toHaveCSS("transition-delay", "0.3s");
  // The picture is slow, so they show up after all. Safari doesn't draw a page this empty at all
  // until it has loaded, so there it can't be seen.
  if (browserName !== "webkit") await expect(initials).toHaveCSS("opacity", "1");
  send();
  await expect(initials).toHaveCount(0);
  await expect(page.getByRole("img", { name: "Maya Rao" })).toBeVisible();
});

test("the initials stay when the picture is missing", async ({ page }) => {
  await openWithPicture(page, async () => ({ status: 404 }));
  await expect(page.locator("[data-slot=avatar-image]")).toHaveCSS("visibility", "hidden");
  await expect(page.getByText("MR", { exact: true })).toHaveCSS("opacity", "1");
});

test("is as tall as a button of the same size", async ({ page }) => {
  await page.goto("/preview/avatar/sizes");
  const boxes = await Promise.all(
    (await page.locator("[data-slot=avatar]").all()).map((avatar) => avatar.boundingBox()),
  );
  expect(boxes.map((box) => box!.height)).toEqual([32, 40, 48]);
});

test("a group reads each name once", async ({ page }) => {
  await page.goto("/preview/avatar/group");
  const group = page.getByRole("group", { name: "People on this project" });
  await expect(group.getByRole("img")).toHaveCount(3);
  await expect(group.getByRole("img", { name: "Tomas Nowak" })).toBeVisible();
  await expect(group).toContainText("+4 more");
});
