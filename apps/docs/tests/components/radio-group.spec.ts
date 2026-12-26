import { expect, test } from "../test";
import { edgeContrast } from "../contrast";

test("arrow keys move and choose, Tab treats the group as one stop", async ({ page }) => {
  await page.goto("/preview/radio-group/horizontal");
  await expect(page.getByRole("radiogroup", { name: "Size" })).toBeVisible();
  const [small, medium, large] = ["Small", "Medium", "Large"].map((name) => page.getByRole("radio", { name }));
  await expect(page.locator("[role=radio][tabindex='0']")).toHaveCount(1);
  await medium!.focus();
  for (const [key, next] of [["ArrowRight", large], ["ArrowDown", small], ["ArrowLeft", large], ["ArrowUp", medium]] as const) {
    await page.keyboard.press(key);
    await expect(next!).toBeFocused();
    await expect(next!).toBeChecked();
  }
  await expect(page.locator("input[name=size]:checked")).toHaveValue("Medium");
});

test("Space and the label choose, and a disabled option can't be chosen", async ({ page }) => {
  await page.goto("/preview/radio-group/states");
  const morning = page.getByRole("radio", { name: "Morning" });
  await morning.focus();
  await page.keyboard.press("Space");
  await expect(morning).toBeChecked();
  await page.getByText("Afternoon").click();
  await expect(page.getByRole("radio", { name: "Afternoon" })).toBeChecked();

  const card = page.getByRole("radio", { name: "Card" });
  await page.getByText("Invoice, for companies only").click({ force: true });
  await expect(card).toBeChecked();
  await card.focus();
  await page.keyboard.press("ArrowDown");
  await expect(card).toBeChecked();
});

test("the group has the error, not each option again", async ({ page }) => {
  await page.goto("/preview/radio-group/states");
  await expect(page.getByRole("radiogroup", { name: "Pickup time" })).toHaveAccessibleDescription("Choose a time first.");
  await expect(page.getByRole("radio", { name: "Morning" })).toHaveAccessibleDescription("");
});

test("has a clear edge in both states", async ({ page }) => {
  await page.goto("/preview/radio-group/basic");
  for (const name of ["Only me", "My team"]) {
    expect(await edgeContrast(page.getByRole("radio", { name })), name).toBeGreaterThanOrEqual(3);
  }
});

test("a card inside a named field names itself, and the field names the group", async ({ page }) => {
  await page.goto("/preview/radio-group/cards");
  await expect(page.getByRole("radiogroup", { name: "Shipping" })).toBeVisible();
  const express = page.getByRole("radio", { name: "Express" });
  await expect(express).toHaveAccessibleDescription("$12, by the end of tomorrow.");
  await page.getByText("$12, by the end of tomorrow.").click();
  await expect(express).toBeChecked();
  await expect(page.locator("input[name=shipping]:checked")).toHaveValue("express");
});
