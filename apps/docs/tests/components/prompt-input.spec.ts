import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { openEarly } from "../early";
import { edgeContrast } from "../contrast";

const text = (page: Page) => page.getByRole("textbox", { name: "Message" });
const form = (page: Page) => page.locator("[data-slot=prompt-input]");

test("Enter sends, Shift+Enter makes a new line, and the box keeps focus", async ({ page }) => {
  await page.goto("/preview/prompt-input/basic");
  await text(page).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toBeEmpty();
  await page.keyboard.type("One");
  await page.keyboard.press("Shift+Enter");
  await page.keyboard.type("Two");
  await expect(text(page)).toHaveValue("One\nTwo");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Sent: One Two");
  await expect(text(page)).toHaveValue("");
  await expect(text(page)).toBeFocused();
});

test("Enter that accepts a word in Japanese does not send", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Only Chromium lets a test compose text");
  await page.goto("/preview/prompt-input/basic");
  await text(page).focus();
  const client = await page.context().newCDPSession(page);
  await client.send("Input.imeSetComposition", { text: "かんじ", selectionStart: 3, selectionEnd: 3 });
  // Without text of its own, because the keyboard software takes this Enter for itself.
  await client.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Enter", code: "Enter" });
  await expect(page.getByRole("status")).toBeEmpty();
  await client.send("Input.insertText", { text: "漢字" });
  await expect(text(page)).toHaveValue("漢字");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Sent: 漢字");
});

test("grows with the text to 12 lines, then scrolls", async ({ page }) => {
  await page.goto("/preview/prompt-input/basic");
  const height = async () => (await text(page).boundingBox())!.height;
  expect(await height()).toBe(44);
  await text(page).fill("1\n2\n3");
  expect(await height()).toBe(92);
  await text(page).fill("line\n".repeat(30));
  expect(await height()).toBe(308);
  expect(await text(page).evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
});

test("the whole box shows the focus ring, and its edge is at least 3:1", async ({ page }) => {
  await page.goto("/preview/prompt-input/basic");
  expect(await edgeContrast(form(page))).toBeGreaterThanOrEqual(3);
  await expect(form(page)).toHaveCSS("outline-style", "none");
  // Pressing an empty part of the box is as good as pressing the text.
  const box = (await form(page).boundingBox())!;
  await page.mouse.click(box.x + 30, box.y + box.height - 20);
  await expect(text(page)).toBeFocused();
  await expect(form(page)).toHaveCSS("outline-style", "solid");
  await expect(form(page)).toHaveCSS("outline-width", "2px");
});

test("text is 16 px on a phone, so it doesn't zoom", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/preview/prompt-input/basic");
  await expect(text(page)).toHaveCSS("font-size", "16px");
});

test("an answer comes in, and can be stopped without sending the next question", async ({ page }) => {
  await page.goto("/preview/prompt-input/chat");
  const replies = page.getByRole("log").locator("[data-slot=bubble][data-align=start]");
  await text(page).fill("How often?");
  await page.keyboard.press("Enter");
  const stop = page.getByRole("button", { name: "Stop" });
  await expect(stop).toBeVisible();
  await expect(replies).toHaveCount(2);
  await expect(page.getByRole("log")).toHaveAttribute("aria-busy", "true");

  await text(page).fill("And in winter?");
  await page.keyboard.press("Enter");
  await expect(text(page)).toHaveValue("And in winter?");
  await stop.click();

  await expect(page.getByRole("button", { name: "Send" })).toBeEnabled();
  await expect(text(page)).toHaveValue("And in winter?");
  const stopped = await replies.last().textContent();
  await page.waitForTimeout(300);
  expect(await replies.last().textContent()).toBe(stopped);
  await expect(replies).toHaveCount(2);
});

test("text typed before the page is ready can be sent", async ({ page }) => {
  const ready = await openEarly(page, "/preview/prompt-input/chat");
  await text(page).fill("How often?");
  await ready();
  await expect(text(page)).toHaveValue("How often?");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByRole("log")).toContainText("How often?");
});

test("a double click on send doesn't stop the answer", async ({ page }) => {
  await page.goto("/preview/prompt-input/chat");
  await text(page).fill("How often?");
  await page.getByRole("button", { name: "Send" }).dblclick();
  await page.waitForTimeout(200);
  await expect(page.getByRole("button", { name: "Stop" })).toBeVisible();
});

test("focus stays on the button when the answer ends", async ({ page }) => {
  await page.goto("/preview/prompt-input/chat");
  await text(page).fill("How often?");
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Stop" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Send" })).toBeFocused();
});

test("files can be removed by keyboard, and the model picker is accessible", async ({ page }) => {
  await page.goto("/preview/prompt-input/attachments");
  const files = page.getByRole("list", { name: "Attached files" });
  await page.getByRole("button", { name: "Remove floor-plan.pdf" }).focus();
  await page.keyboard.press("Enter");
  await expect(files.getByRole("listitem")).toHaveCount(1);
  await expect(text(page)).toBeFocused();

  const picker = page.getByRole("button", { name: "Model: Quick" });
  await picker.click();
  await expect(page.getByRole("dialog", { name: "Model" })).toHaveCSS("opacity", "1");
  expect((await new AxeBuilder({ page }).include("[role=dialog]").analyze()).violations).toEqual([]);
  await page.getByRole("button", { name: /^Careful/ }).click();
  await expect(page.getByRole("button", { name: "Model: Careful" })).toBeFocused();
});

test("a suggestion fills the box", async ({ page }) => {
  await page.goto("/preview/prompt-input/controlled");
  await page.getByRole("button", { name: "Plan a week of dinners" }).click();
  await expect(text(page)).toHaveValue("Plan a week of dinners");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(text(page)).toHaveValue("");
  await expect(page).toHaveURL(/controlled$/);
});
