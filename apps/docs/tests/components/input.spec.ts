import { expect, test } from "../test";
import { edgeContrast, textContrast } from "../contrast";
import { expectFocusRing } from "../focus-ring";

test("takes its name, description, error and disabled state from a Field", async ({ page }) => {
  // Fails if the page and the package ever load two copies of Base UI.
  await page.goto("/preview/input/field");
  await expect(page.getByRole("textbox", { name: "Display name" })).toHaveAccessibleDescription(
    "Everyone in your team sees this.",
  );

  await page.goto("/preview/input/disabled");
  await expect(page.getByRole("textbox", { name: "Plan" })).toBeDisabled();

  await page.goto("/preview/input/error");
  const input = page.getByRole("textbox", { name: "Shop address" });
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(input).toHaveAccessibleDescription(/Use lowercase letters/);
  await input.fill("my-shop");
  await expect(input).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Use lowercase letters")).toBeHidden();
});

test("a form shows what is wrong, moves focus there, and sends the value with Enter", async ({ page }) => {
  await page.goto("/preview/input/form");
  const input = page.getByRole("textbox", { name: "Email" });
  await page.getByRole("button", { name: "Join the list" }).click();
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(input).toBeFocused();
  await expect(page.getByText("Enter your email address.")).toBeVisible();

  await page.keyboard.type("sam");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Enter a full address")).toBeVisible();

  // The wrong text is selected, so typing replaces it.
  await page.keyboard.type("sam@example.com");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Done. We will write to sam@example.com.");
});

test("shows the focus ring, in red when it is wrong", async ({ page }) => {
  await page.goto("/preview/input/basic");
  await expectFocusRing(page.getByRole("textbox"));
  await page.goto("/preview/input/error");
  await expectFocusRing(page.getByRole("textbox"), "rgb(180, 35, 24)");
});

test("edges are at least 3:1 and text at least 4.5:1", async ({ page }) => {
  await page.goto("/preview/input/basic");
  const input = page.getByRole("textbox");
  expect.soft(await edgeContrast(input), "edge").toBeGreaterThanOrEqual(3);
  await page.locator("main").evaluate((el) => (el.style.background = "var(--tb-surface)"));
  expect.soft(await edgeContrast(input), "edge on a card").toBeGreaterThanOrEqual(3);
  expect.soft(await textContrast(input), "placeholder").toBeGreaterThanOrEqual(4.5);

  await page.goto("/preview/input/error");
  expect.soft(await edgeContrast(page.getByRole("textbox")), "edge, error").toBeGreaterThanOrEqual(3);
  expect
    .soft(await textContrast(page.getByText("Use lowercase letters")), "error text")
    .toBeGreaterThanOrEqual(4.5);

  // Disabled text has no minimum, but it is often still worth reading.
  await page.goto("/preview/input/disabled");
  expect.soft(await edgeContrast(page.getByRole("textbox")), "edge, disabled").toBeGreaterThanOrEqual(3);
  expect.soft(await textContrast(page.getByRole("textbox")), "disabled").toBeGreaterThanOrEqual(4.5);
});

test("a border carries the shape in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Playwright can't force colors in WebKit");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/input/basic");
  await expect(page.getByRole("textbox")).toHaveCSS("border-top-width", "1px");
  await expect(page.getByRole("textbox")).not.toHaveCSS("border-top-color", /rgba/);
});
