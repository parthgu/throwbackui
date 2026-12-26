import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";
import { expectFocusRing } from "../focus-ring";

test("opens and closes with the keyboard", async ({ page }) => {
  await page.goto("/preview/tool/states");
  const header = page.getByRole("button", { name: "Read the contract Done" });
  await expectFocusRing(header);
  await page.keyboard.press("Enter");
  await expect(header).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("The contract runs until March 31")).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.keyboard.press("Space");
  await expect(page.getByText("The contract runs until March 31")).toHaveCount(0);
});

test("a call without details can't be opened", async ({ page }) => {
  await page.goto("/preview/tool/states");
  const header = page.getByRole("button", { name: "Check the calendar Running" });
  await expect(header).toBeDisabled();
  await expect(header.locator("> svg")).toBeHidden();
});

test("the state changes while it is open", async ({ page }) => {
  await page.goto("/preview/tool/running");
  await page.getByRole("button", { name: "Get the weather in Lisbon" }).click();
  await expect(page.getByText("Output", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Run again" }).click();
  await expect(page.getByRole("button", { name: "Get the weather in Lisbon Running" })).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Output", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Output", { exact: true })).toBeVisible();
});
