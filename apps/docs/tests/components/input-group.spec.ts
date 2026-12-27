import { expect, test } from "../test";
import { edgeContrast } from "../contrast";
import { tokenColor } from "../focus-ring";

test("the whole box shows the focus ring, and pressing an addon focuses the text", async ({ page }) => {
  await page.goto("/preview/input-group/basic");
  const box = page.locator("[data-slot=input-group]");
  expect(await edgeContrast(box)).toBeGreaterThanOrEqual(3);
  await expect(box).toHaveCSS("outline-style", "none");
  await page.getByText("24 orders").click();
  await expect(page.getByRole("searchbox")).toBeFocused();
  await expect(box).toHaveCSS("outline-style", "solid");
  await expect(box).toHaveCSS("outline-width", "2px");
  await expect(page.getByRole("searchbox")).toHaveCSS("outline-style", "none");

  await page.goto("/preview/input-group/textarea");
  await page.getByText("280 left").click();
  await expect(page.getByRole("textbox")).toBeFocused();
});

test("the box is as tall as an Input, and its buttons keep the same distance to the edge", async ({ page }) => {
  await page.goto("/preview/input-group/buttons");
  const box = (await page.locator("[data-slot=input-group]").last().boundingBox())!;
  const button = (await page.getByRole("button", { name: "Apply" }).boundingBox())!;
  expect(box.height).toBe(40);
  expect(button.y - box.y).toBe(4);
  expect(box.x + box.width - (button.x + button.width)).toBeCloseTo(4, 0);
});

test("a button works without moving focus to the text, and Tab reaches it", async ({ page, browserName }) => {
  await page.goto("/preview/input-group/buttons");
  const password = page.getByRole("textbox", { name: "Password" });
  const show = page.getByRole("button", { name: "Show password" });
  await password.focus();
  if (browserName !== "webkit") {
    await page.keyboard.press("Tab");
    await expect(show).toBeFocused();
  }
  await show.click();
  await expect(password).toHaveAttribute("type", "text");
  await expect(password).not.toBeFocused();

  await expect(page.getByRole("button", { name: "Apply" })).toBeDisabled();
  await page.getByRole("textbox", { name: "Discount code" }).fill("SPRING");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByRole("status")).toHaveText("SPRING was applied.");
});

test("the box shows the error of a Field and the disabled state of its input", async ({ page }) => {
  await page.goto("/preview/input-group/error");
  const box = page.locator("[data-slot=input-group]");
  const input = page.getByRole("textbox", { name: "Username" });
  await expect(input).toHaveAccessibleDescription(/Remove the spaces/);
  const danger = await tokenColor(page, "--tb-danger");
  await expect(box).toHaveCSS("border-top-color", danger);
  await input.focus();
  await expect(box).toHaveCSS("outline-color", danger);
  await input.fill("ada");
  await expect(box).not.toHaveCSS("border-top-color", danger);

  await page.goto("/preview/input-group/disabled");
  await expect(box).toHaveCSS("background-color", await tokenColor(page, "--tb-disabled"));
});

test("a row of buttons wraps when the text is large", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto("/preview/input-group/textarea");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  const [box, button] = [
    (await page.locator("[data-slot=input-group]").boundingBox())!,
    (await page.getByRole("button", { name: "Comment" }).boundingBox())!,
  ];
  expect(button.x + button.width).toBeLessThan(box.x + box.width);
});

test("sending a comment moves the focus back to the text", async ({ page }) => {
  await page.goto("/preview/input-group/textarea");
  await page.getByRole("textbox", { name: "Comment" }).fill("Looks good");
  await page.getByRole("button", { name: "Comment" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("textbox", { name: "Comment" })).toBeFocused();
  await expect(page.getByRole("textbox", { name: "Comment" })).toHaveValue("");
});
