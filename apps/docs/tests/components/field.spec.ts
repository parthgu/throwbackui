import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";

const formData = (page: Page) =>
  page.locator("form").evaluate((form: HTMLFormElement) => [...new FormData(form)]);

test("an empty form shows every message and goes to the first problem", async ({ page }) => {
  await page.goto("/preview/field/form");
  await page.getByRole("button", { name: "Send report" }).click();

  const subject = page.getByRole("textbox", { name: "Subject" });
  await expect(subject).toBeFocused();
  await expect(subject).toHaveAttribute("aria-invalid", "true");
  await expect(subject).toHaveAccessibleDescription("Write a short subject.");
  await expect(page.getByRole("textbox", { name: "What happened?" })).toHaveAccessibleDescription(
    "Say what you did and what you saw. Write at least 10 characters.",
  );
  await expect(page.getByRole("radiogroup", { name: "How urgent is it?" })).toHaveAccessibleDescription(
    "Choose one.",
  );
  await expect(page.getByRole("status")).toBeEmpty();
  // The message is read with the group, and not again with each option.
  await expect(page.getByRole("radio").first()).toHaveAccessibleDescription("");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("sends the value of all four controls, filled in through their labels", async ({ page }) => {
  await page.goto("/preview/field/form");
  await page.getByText("Subject").click();
  await expect(page.getByRole("textbox", { name: "Subject" })).toBeFocused();
  await page.keyboard.type("Search is slow");
  await page.getByText("What happened?").click();
  await expect(page.getByRole("textbox", { name: "What happened?" })).toBeFocused();
  await page.keyboard.type("I typed a word.\nIt took a minute.");
  await page.getByText("I found a way around it").click();
  await expect(page.getByRole("radio", { name: "I found a way around it" })).toBeChecked();

  expect(await formData(page)).toEqual([
    ["subject", "Search is slow"],
    ["details", "I typed a word.\nIt took a minute."],
    ["urgency", "annoying"],
    ["copy", "yes"],
  ]);
  await page.getByRole("button", { name: "Send report" }).click();
  await expect(page.getByRole("status")).toHaveText("Sent “Search is slow” as annoying.");

  await page.getByText("Email me a copy").click();
  await expect(page.getByRole("checkbox")).not.toBeChecked();
  expect((await formData(page)).map(([name]) => name)).toEqual(["subject", "details", "urgency"]);
});

test("a field checks itself when it is left, and another takes its messages from code", async ({ page }) => {
  await page.goto("/preview/field/errors");
  const site = page.getByRole("textbox", { name: "Website" });
  await site.fill("example");
  await expect(site).not.toHaveAttribute("aria-invalid", "true");
  await site.blur();
  await expect(site).toHaveAccessibleDescription("Start the address with https://");

  const password = page.getByLabel("New password");
  await expect(password).toHaveAccessibleDescription("Use at least 12 characters. Add a number.");
  await password.fill("sunshine 2027 and rain");
  await expect(password).not.toHaveAttribute("aria-invalid", "true");
  await expect(password).toHaveAccessibleDescription("");
});

test("a choice card works by mouse and keyboard, and shows one ring", async ({ page }) => {
  await page.goto("/preview/field/choice-cards");
  await expect(page.getByRole("group", { name: "Plan" })).toBeVisible();
  const solo = page.getByRole("radio", { name: "Solo", exact: true });
  await expect(solo).toHaveAccessibleDescription("One person and up to three projects.");

  await page.getByText("One person and up to three projects.").click();
  await expect(solo).toBeChecked();
  await page.getByText("Company").click({ force: true });
  await expect(solo).toBeChecked();

  // The disabled third card is skipped.
  await solo.focus();
  await page.keyboard.press("ArrowUp");
  const team = page.getByRole("radio", { name: "Team" });
  await expect(team).toBeFocused();
  await expect(team).toBeChecked();
  const card = page.locator("label", { has: team });
  await expect(card).toHaveCSS("outline-width", "2px");
  await expect(card).toHaveCSS("outline-style", "solid");
  await expect(team).toHaveCSS("outline-style", "none");
});

test("a responsive field puts the label beside the control only when there is room", async ({ page }) => {
  await page.goto("/preview/field/responsive");
  const label = page.getByText("Display name");
  const input = page.getByRole("textbox", { name: "Display name" });
  const beside = async () => {
    const [a, b] = [(await label.boundingBox())!, (await input.boundingBox())!];
    return b.y < a.y + a.height;
  };
  await page.setViewportSize({ width: 1024, height: 700 });
  expect(await beside()).toBe(true);
  await page.setViewportSize({ width: 390, height: 700 });
  expect(await beside()).toBe(false);
});

test("a reset puts back every control and takes the errors away", async ({ page }) => {
  await page.goto("/preview/field/form");
  const start = await formData(page);
  await page.getByRole("checkbox", { name: "Email me a copy" }).click();
  await page.getByRole("textbox", { name: "Subject" }).fill("Search is slow");
  await page.getByRole("button", { name: "Send report" }).click();
  await expect(page.getByText("Choose one.")).toBeVisible();
  await page.getByRole("radio", { name: "I can’t work" }).click();

  await page.locator("form").evaluate((form: HTMLFormElement) => form.reset());
  await expect(page.getByRole("checkbox", { name: "Email me a copy" })).toBeChecked();
  await expect(page.getByRole("radio", { name: "I can’t work" })).not.toBeChecked();
  await expect(page.locator("[data-slot=field-error]")).toHaveCount(0);
  await expect(page.locator("[aria-invalid=true]")).toHaveCount(0);
  expect(await formData(page)).toEqual(start);
});
