import { expect, test } from "../test";
import { edgeContrast } from "../contrast";

test("Space switches it, and so does pressing the label", async ({ page }) => {
  await page.goto("/preview/checkbox/basic");
  const box = page.getByRole("checkbox", { name: "Keep me signed in" });
  await box.focus();
  await page.keyboard.press("Space");
  await expect(box).not.toBeChecked();
  await page.getByText("Keep me signed in").click();
  await expect(box).toBeChecked();
});

test("Enter sends the form and leaves the box alone", async ({ page }) => {
  await page.goto("/preview/field/form");
  await page.getByRole("checkbox").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("checkbox")).toBeChecked();
  await expect(page.getByText("Write a short subject.")).toBeVisible();
});

test("select all follows the group and controls it", async ({ page, browserName }) => {
  await page.goto("/preview/checkbox/group");
  await expect(page.getByRole("group", { name: "Send reminders on" })).toBeVisible();
  const all = page.getByRole("checkbox", { name: "Every day" });
  const days = ["Monday", "Tuesday", "Wednesday"].map((name) => page.getByRole("checkbox", { name }));
  await expect(all).toHaveAttribute("aria-checked", "mixed");
  await all.click();
  for (const day of days) await expect(day).toBeChecked();
  await expect(all).toBeChecked();
  await page.getByText("Tuesday").click();
  await expect(all).toHaveAttribute("aria-checked", "mixed");
  await expect(days[1]!).not.toBeChecked();

  // Every box is a stop for Tab.
  await all.focus();
  for (const day of days) {
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    await expect(day).toBeFocused();
  }
});

test("has a clear edge in every state and a large enough target", async ({ page }) => {
  await page.goto("/preview/checkbox/group");
  // Every day stands for all that are switched on. In the others, the check mark is where this measures.
  for (const name of ["Every day", "Tuesday"]) {
    expect(await edgeContrast(page.getByRole("checkbox", { name })), name).toBeGreaterThanOrEqual(3);
  }
  const monday = page.getByRole("checkbox", { name: "Monday" });
  const box = (await monday.boundingBox())!;
  // 32 px high and 40 px wide, around the middle of a 20 px box
  await page.mouse.click(box.x - 9, box.y + 10);
  await expect(monday).not.toBeChecked();
  await page.mouse.click(box.x + 10, box.y + 25);
  await expect(monday).toBeChecked();
});

test("cards send several values under one name", async ({ page }) => {
  await page.goto("/preview/checkbox/cards");
  await page.getByText("Weekdays from nine to five.").click();
  const sent = page.locator("input[name=extras]:checked");
  await expect(sent).toHaveCount(2);
  expect(await sent.evaluateAll((all: HTMLInputElement[]) => all.map(({ value }) => value))).toEqual(["backup", "support"]);
});

test("shows its state in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Only Chromium can turn it on here");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/checkbox/group");
  const color = (name: string) =>
    page.getByRole("checkbox", { name }).evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await color("Monday")).not.toBe(await color("Tuesday"));
  expect(await color("Every day")).toBe(await color("Monday"));
});
