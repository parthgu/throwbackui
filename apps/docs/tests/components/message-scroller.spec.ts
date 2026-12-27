import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "../test";
import { expectFocusRing } from "../focus-ring";

const viewport = (page: Page) => page.locator("[data-slot=message-scroller-viewport]");
const row = (page: Page, id: string) => page.locator(`[data-message-id="${id}"]`);
const button = (page: Page) => page.locator("[data-slot=message-scroller-button]");
const left = (page: Page) => viewport(page).evaluate((el) => el.scrollHeight - el.clientHeight - el.scrollTop);
/** The most that was below the end of the viewport in any frame while text streamed in. */
const furthest = (page: Page) =>
  viewport(page).evaluate(async (el) => {
    let most = 0;
    let sizes = 0;
    // Runs after the one of the component and before the browser paints.
    const observer = new ResizeObserver(() => {
      sizes += 1;
      most = Math.max(most, el.scrollHeight - el.clientHeight - el.scrollTop);
    });
    observer.observe(el.querySelector("[data-slot=message-scroller-content]")!);
    await new Promise((resolve) => setTimeout(resolve, 700));
    observer.disconnect();
    if (sizes < 2) throw new Error("No text came in.");
    return most;
  });
const top = (page: Page) => viewport(page).evaluate((el) => el.scrollTop);
/** How far the row is below the top of the viewport. */
const offset = async (page: Page, target: Locator) =>
  (await target.boundingBox())!.y - (await viewport(page).boundingBox())!.y;

async function ask(page: Page, text: string) {
  await page.getByRole("textbox", { name: "Message" }).fill(text);
  await page.keyboard.press("Enter");
}

test("a new question goes to the top, and the response is followed when the space is full", async ({ page }) => {
  await page.goto("/preview/message-scroller/basic");
  await ask(page, "Yes, plan each day");
  // 64 px of the message before it stay visible.
  await expect.poll(async () => Math.round(await offset(page, row(page, "3")))).toBe(64);
  await expect(button(page)).toHaveAttribute("data-active", "false");

  await expect.poll(() => offset(page, row(page, "3")), { timeout: 8000 }).toBeLessThan(40);
  expect(await furthest(page)).toBeLessThan(2);
});

test("keeps up with lines that come in faster than the browser paints", async ({ page }) => {
  await page.goto("/preview/message-scroller/basic");
  const measured = furthest(page);
  await row(page, "2")
    .locator("[data-slot=bubble-content]")
    .evaluate(async (el) => {
      for (let i = 0; i < 60; i++) {
        el.append("\nOne more line");
        await new Promise((resolve) => setTimeout(resolve, 4));
      }
    });
  expect(await measured).toBeLessThan(2);
  expect(await left(page)).toBeLessThan(2);
});

for (const how of ["wheel", "PageUp"]) {
  test(`scrolling up with ${how} stops following, and the button starts it again`, async ({ page }) => {
    await page.goto("/preview/message-scroller/basic");
    await ask(page, "Yes, plan each day");
    await expect.poll(() => offset(page, row(page, "3")), { timeout: 8000 }).toBeLessThan(40);
    await viewport(page).focus();
    await viewport(page).hover();
    if (how === "wheel") await page.mouse.wheel(0, -60);
    else await page.keyboard.press(how);
    await expect(button(page)).toHaveAttribute("data-active", "true");
    await page.waitForTimeout(300);
    const before = await top(page);
    await page.waitForTimeout(500);
    expect(await top(page)).toBe(before);

    await expectFocusRing(button(page));
    await page.keyboard.press("Enter");
    await expect(viewport(page)).toBeFocused();
    await expect.poll(() => left(page)).toBeLessThan(2);
    await expect(button(page)).toHaveAttribute("data-active", "false");
    await page.waitForTimeout(400);
    expect(await left(page)).toBeLessThan(2);
  });
}

test("opens at the last question, with the end below", async ({ page }) => {
  await page.goto("/preview/message-scroller/saved");
  await expect(viewport(page)).toBeVisible();
  expect(Math.round(await offset(page, row(page, "a3")))).toBe(64);
  await expect(page.locator("[data-slot=message-scroller]")).toHaveAttribute("data-scrollable", "start end");
  await viewport(page).focus();
  await page.keyboard.press("End");
  await expect.poll(() => left(page)).toBeLessThan(2);
  await expect(button(page)).toHaveAttribute("data-active", "false");
  await expect(button(page)).toHaveCSS("opacity", "0");
});

test("earlier messages load above without moving the ones in view", async ({ page }) => {
  await page.goto("/preview/message-scroller/history");
  expect(await left(page)).toBeLessThan(2);
  await viewport(page).focus();
  await page.keyboard.press("Home");
  await expect.poll(() => top(page)).toBe(0);
  const before = await offset(page, row(page, "message-6"));
  await page.getByRole("button", { name: "Load earlier messages" }).click();
  await expect(row(page, "message-3")).toBeAttached();
  expect(Math.abs((await offset(page, row(page, "message-6"))) - before)).toBeLessThan(1.5);
});

test("a picture that loads above while the user scrolls doesn't move the text", async ({ page }) => {
  await page.goto("/preview/message-scroller/history");
  await expect.poll(() => top(page)).toBeGreaterThan(100);
  const before = await offset(page, row(page, "message-10"));
  await viewport(page).evaluate(async (el) => {
    el.scrollTop -= 20;
    el.querySelector<HTMLElement>("[data-message-id]")!.style.paddingTop = "80px";
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  expect(Math.abs((await offset(page, row(page, "message-10"))) - before - 20)).toBeLessThan(1.5);
});

test("jumps to a message, and marks the turn in view", async ({ page }) => {
  await page.goto("/preview/message-scroller/jump");
  const topic = (name: string) => page.getByRole("button", { name });
  await expect(topic("Flour")).toHaveAttribute("aria-current", "true");
  await topic("Oven").click();
  await expect.poll(async () => Math.round(await offset(page, row(page, "oven")))).toBe(16);
  await expect(topic("Oven")).toHaveAttribute("aria-current", "true");
  await expect(topic("Flour")).not.toHaveAttribute("aria-current");
  await topic("Starter").click();
  await expect(topic("Starter")).toHaveAttribute("aria-current", "true");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("stays at the end when the viewport gets smaller, as with an on-screen keyboard", async ({ page }) => {
  await page.goto("/preview/message-scroller/history");
  await page.locator("[data-slot=card]").evaluate((el) => (el.style.height = "200px"));
  await expect.poll(async () => (await viewport(page).boundingBox())!.height).toBeLessThan(200);
  expect(await left(page)).toBeLessThan(2);
});

test("jumps without an animation with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/preview/message-scroller/jump");
  await page.getByRole("button", { name: "Oven" }).click();
  expect(Math.round(await offset(page, row(page, "oven")))).toBe(16);
});

test("text that streams in through React doesn't make the ResizeObserver complain", async ({ page }) => {
  await page.goto("/preview/message-scroller/basic");
  await ask(page, "Yes, plan each day");
  await expect(row(page, "3-reply")).toBeVisible();
  const errors = await row(page, "2").evaluate(async (el) => {
    const found: string[] = [];
    addEventListener("error", ({ message }) => found.push(message));
    // The page writes a word every 30 ms, and this changes what is in view in between.
    for (let i = 0; i < 90; i++) {
      await new Promise(requestAnimationFrame);
      el.style.paddingBottom = `${(i % 6) * 60}px`;
    }
    return found;
  });
  expect(errors).toEqual([]);
});

test("a short answer stays in place when something above it changes its height", async ({ page }) => {
  await page.goto("/preview/message-scroller/basic");
  await ask(page, "Yes, plan each day");
  await expect(row(page, "3-reply")).toBeVisible();
  await page.getByRole("button", { name: "Stop" }).click();
  const question = async () => Math.round(await offset(page, row(page, "3")));
  await expect.poll(question).toBe(64);
  for (const height of ["180px", ""]) {
    await row(page, "2").evaluate((el, padding) => (el.style.paddingTop = padding), height);
    await expect.poll(question).toBe(64);
  }
});

test("focus moves to the list when the last older messages are loaded", async ({ page }) => {
  await page.goto("/preview/message-scroller/history");
  const earlier = page.getByRole("button", { name: "Load earlier messages" });
  await earlier.focus();
  await page.keyboard.press("Enter");
  await expect(earlier).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(viewport(page)).toBeFocused();
});
