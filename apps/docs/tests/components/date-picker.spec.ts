import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "../test";
import { tokenColor } from "../focus-ring";
import { openEarly } from "../early";
import { edgeContrast, textContrast } from "../contrast";

// The calendar opens on today, so every run gets the same one.
const today = new Date(2026, 11, 16, 12);
// Presses only count once the page runs in the browser.
const open = (page: Page, example: string) => page.goto(`/preview/date-picker/${example}`, { waitUntil: "networkidle" });
const field = (page: Page) => page.locator("[data-slot=date-picker]");
const sent = (page: Page, name: string) => page.locator(`input[type=hidden][name=${name}]`);
const focusedDay = (page: Page) =>
  page.evaluate(() => (document.activeElement as HTMLElement).dataset.day);

test.beforeEach(({ page }) => page.clock.setFixedTime(today));

test("reads a typed date, writes it out and sends it as YYYY-MM-DD", async ({ page }) => {
  await open(page, "basic");
  const box = page.getByRole("textbox", { name: "Due date" });
  await expect(box).toHaveAttribute("placeholder", "MM/DD/YYYY");
  await page.getByText("Due date").click();
  await expect(box).toBeFocused();

  await box.fill("12/25/26");
  await page.keyboard.press("Enter");
  await expect(box).toHaveValue("Dec 25, 2026");
  await expect(sent(page, "due")).toHaveValue("2026-12-25");

  await box.fill("feb 28 2027");
  await box.blur();
  await expect(box).toHaveValue("Feb 28, 2027");
  await expect(sent(page, "due")).toHaveValue("2027-02-28");

  await box.fill("");
  await box.blur();
  await expect(box).toHaveValue("");
  await expect(sent(page, "due")).toHaveValue("");
  await expect(box).not.toHaveAttribute("aria-invalid", "true");
});

test("keeps text it can't use, and the field says why", async ({ page }) => {
  await open(page, "limits");
  const box = page.getByRole("textbox", { name: "First day at work" });
  const cases = [
    ["2/30/2027", "Write the date as MM/DD/YYYY."],
    ["13/13/2027", "Write the date as MM/DD/YYYY."],
    ["1/9/2027", "Pick a weekday from January 4, 2027."],
  ] as const;
  for (const [text, message] of cases) {
    await box.fill(text);
    await box.blur();
    await expect(page.getByText(message, { exact: true })).toBeVisible();
    await expect(box).toHaveValue(text);
    await expect(box).toHaveAttribute("aria-invalid", "true");
    await expect(box).toHaveAccessibleDescription(new RegExp(message.replaceAll(".", "\\.")));
    await expect(sent(page, "start")).toHaveValue("");
  }
  await box.fill("1/11/2027");
  await box.blur();
  await expect(box).toHaveValue("Jan 11, 2027");
  await expect(box).not.toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Write the date as")).toBeHidden();
});

test("says what is wrong on Enter", async ({ page }) => {
  await open(page, "limits");
  await page.getByRole("textbox").fill("soon");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Write the date as MM/DD/YYYY.")).toBeVisible();
  await expect(page.getByRole("textbox")).toBeFocused();
});

test("says what is wrong as soon as Tab leaves the text", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari only tabs to buttons when a system setting is on");
  await open(page, "limits");
  await page.getByRole("textbox").fill("soon");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: /^Choose a date/ })).toBeFocused();
  await expect(page.getByText("Write the date as MM/DD/YYYY.")).toBeVisible();
});

test("picks a date by keyboard", async ({ page }) => {
  await open(page, "basic");
  const button = page.getByRole("button");
  await expect(button).toHaveAccessibleName(/^Choose a date.*Due date$/);
  await button.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Choose a date" });
  await expect(dialog.getByRole("application", { name: "December 2026" })).toBeVisible();

  // It opens on today, and the arrow keys work straight away.
  await expect.poll(() => focusedDay(page)).toBe("12/16/2026");
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => focusedDay(page)).toBe("12/23/2026");
  await page.keyboard.press("PageDown");
  await expect(dialog.getByRole("application", { name: "January 2027" })).toBeVisible();
  await page.keyboard.press("PageUp");
  await expect.poll(() => focusedDay(page)).toBe("12/23/2026");
  await page.keyboard.press("Home");
  await expect.poll(() => focusedDay(page)).toBe("12/20/2026");
  await page.keyboard.press("End");
  await expect.poll(() => focusedDay(page)).toBe("12/26/2026");
  // Colors only count once the fade is over.
  await expect(dialog).toHaveCSS("opacity", "1");
  // Base UI's own focus guards have no name in Safari.
  const axe = new AxeBuilder({ page }).exclude("[data-base-ui-focus-guard]");
  expect((await axe.analyze()).violations).toEqual([]);

  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
  await expect(button).toHaveAccessibleName(/^Choose a date, Dec 26, 2026.*Due date$/);
  await expect(page.getByRole("textbox")).toHaveValue("Dec 26, 2026");
  await expect(sent(page, "due")).toHaveValue("2026-12-26");

  // It opens on the picked day after that, and Escape changes nothing.
  await page.keyboard.press("Space");
  await expect.poll(() => focusedDay(page)).toBe("12/26/2026");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
  await expect(sent(page, "due")).toHaveValue("2026-12-26");
});

test("Enter in the text box doesn't open the calendar, and Tab reaches every part", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari only tabs to buttons when a system setting is on");
  await open(page, "range");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("textbox").first()).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("textbox").last()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button")).toBeFocused();
});

test("a range waits for both ends, and starts over after that", async ({ page }) => {
  await open(page, "range");
  const start = page.getByRole("textbox", { name: "Your stay", exact: true });
  const end = page.getByRole("textbox", { name: "Your stay End date" });
  await expect(start).toHaveAccessibleDescription("Start date");
  const button = page.getByRole("button", { name: /^Choose dates/ });
  await button.click();
  const dialog = page.getByRole("dialog", { name: "Choose dates" });
  const days = dialog.locator("button[data-day]");
  await days.nth(10).click();
  await expect(dialog).toBeVisible();
  await days.nth(16).click();
  await expect(dialog).toBeHidden();
  await expect(start).toHaveValue("Dec 9, 2026");
  await expect(end).toHaveValue("Dec 15, 2026");
  await expect(sent(page, "stay")).toHaveValue("2026-12-09");
  await expect(sent(page, "stayEnd")).toHaveValue("2026-12-15");

  await button.click();
  await expect(dialog.locator("button[data-range-middle=true]")).toHaveCount(5);
  await days.nth(20).click();
  await expect(dialog.locator("button[data-range-middle=true]")).toHaveCount(0);
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
  await expect(start).toHaveValue("Dec 9, 2026");
  await expect(end).toHaveValue("Dec 15, 2026");
});

test("a typed range can't end before it starts", async ({ page }) => {
  await open(page, "range");
  const end = page.getByRole("textbox").last();
  await end.fill("12/1/2026");
  await end.blur();
  await expect(end).toHaveAttribute("aria-invalid", "true");
  await expect(end).toHaveJSProperty("validationMessage", "The end can't be before the start.");
  await expect(page.getByRole("textbox").first()).not.toHaveAttribute("aria-invalid", "true");
  await expect(sent(page, "stayEnd")).toHaveValue("");
});

test("a date typed before the page is ready is kept", async ({ page }) => {
  let ready = await openEarly(page, "/preview/date-picker/basic");
  await page.getByRole("textbox").fill("12/28/2026");
  await ready();
  await expect(page.getByRole("textbox")).toHaveValue("12/28/2026");
  await page.getByRole("textbox").blur();
  await expect(sent(page, "due")).toHaveValue("2026-12-28");

  // Someone who has moved on by then.
  await page.unrouteAll();
  ready = await openEarly(page, "/preview/date-picker/basic");
  await page.getByRole("textbox").fill("12/28/2026");
  await page.getByRole("textbox").blur();
  await ready();
  await expect(sent(page, "due")).toHaveValue("2026-12-28");
});

test("a range is never cut off, and its dash sits in the middle", async ({ page }) => {
  await open(page, "range");
  const boxes = page.getByRole("textbox");
  /** How much text is cut off, and the space before and after the dash. */
  const measure = () =>
    field(page).evaluate((el) => {
      const [start, end] = [...el.querySelectorAll<HTMLInputElement>("[data-slot=date-picker-input]")] as [
        HTMLInputElement,
        HTMLInputElement,
      ];
      const pen = document.createElement("canvas").getContext("2d")!;
      const style = getComputedStyle(start);
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      pen.letterSpacing = style.letterSpacing;
      const text = (box: HTMLInputElement) => {
        const from = box.getBoundingClientRect().left + parseFloat(getComputedStyle(box).paddingLeft);
        const width = pen.measureText(box.value || box.placeholder).width;
        return { from, to: from + width, over: from + width - box.getBoundingClientRect().right };
      };
      const dash = document.createRange();
      dash.selectNodeContents(end.previousElementSibling!);
      const { left, right } = dash.getBoundingClientRect();
      return {
        over: Math.max(text(start).over, text(end).over),
        before: left - text(start).to,
        after: text(end).from - right,
        lines: start.getBoundingClientRect().top === end.getBoundingClientRect().top ? 1 : 2,
      };
    });
  for (const [start, end] of [["Dec 28, 2026", "Jan 6, 2027"], ["", ""], ["28 de set. de 2028", "30 de set. de 2028"]]) {
    await boxes.first().fill(start!);
    await boxes.last().fill(end!);
    for (const width of [320, 390, 768]) {
      await page.setViewportSize({ width, height: 800 });
      const { over, before, after, lines } = await measure();
      const where = `"${start}" at ${width}px`;
      expect(over, where).toBeLessThanOrEqual(0.5);
      // The long one just about fits at 390 px, which depends on how the system draws text.
      if (width !== 390 || start!.length < 13) expect(lines, where).toBe(width === 320 ? 2 : 1);
      // Text that is typed and not read yet keeps room for the example.
      if (lines === 1) expect(Math.abs(before - after), where).toBeLessThan(start ? 14 : 2);
    }
  }
  await page.reload();
  const { before, after } = await measure();
  expect(Math.abs(before - after)).toBeLessThan(2);
});

test("pressing an empty part of a range focuses one of its boxes", async ({ page }) => {
  await open(page, "range");
  for (const width of [320, 768]) {
    await page.setViewportSize({ width, height: 800 });
    const { x, y, height } = (await field(page).boundingBox())!;
    const icon = (await page.getByRole("button").boundingBox())!;
    for (const at of [x + 4, icon.x - 8]) {
      for (const line of [y + 20, y + height - 20]) {
        await page.evaluate(() => (document.activeElement as HTMLElement).blur());
        await page.mouse.click(at, line);
        await expect(page.locator("[data-slot=date-picker-input]:focus")).toHaveCount(1);
      }
    }
  }
});

test("the calendar fits on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await open(page, "range");
  await page.getByRole("button").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveCSS("opacity", "1");
  const box = (await dialog.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(7);
  expect(box.x + box.width).toBeLessThanOrEqual(313);
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(568);
});

test("a form asks for the date, and gets the right one", async ({ page }) => {
  await open(page, "form");
  const box = page.getByRole("textbox", { name: "Day of your visit" });
  await page.getByRole("textbox", { name: "Name" }).fill("Ada Moreno");
  await page.getByRole("button", { name: "Book the visit" }).click();
  await expect(box).toHaveAttribute("aria-invalid", "true");
  await expect(box).toBeFocused();
  await expect(page.getByRole("status")).toBeEmpty();

  await box.fill("whenever");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Write the date as MM/DD/YYYY.")).toBeVisible();
  await expect(page.getByRole("status")).toBeEmpty();

  // Enter reads the date first, so the form gets it in the same press.
  await box.fill("1/8/2027");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Ada Moreno is booked for 2027-01-08.");
});

test("typing and picking follow the language", async ({ page }) => {
  await open(page, "language");
  const box = page.getByRole("textbox", { name: "Liefertermin" });
  await expect(box).toHaveAttribute("placeholder", "TT.MM.JJJJ");
  await box.fill("3. März 2027");
  await box.blur();
  await expect(box).toHaveValue("03.03.2027");
  await expect(sent(page, "delivery")).toHaveValue("2027-03-03");
  await page.getByRole("button", { name: /^Datum wählen/ }).click();
  await expect(page.getByRole("application", { name: "März 2027" })).toBeVisible();
});

test("a date of birth can't be outside the years in the dropdown", async ({ page }) => {
  await open(page, "birthday");
  const box = page.getByRole("textbox");
  await box.fill("5/12/1890");
  await box.blur();
  await expect(box).toHaveAttribute("aria-invalid", "true");
  await box.fill("5/12/94");
  await box.blur();
  await expect(box).toHaveValue("May 12, 1994");
  await page.getByRole("button").click();
  await expect(page.getByRole("combobox", { name: "Year" })).toHaveValue("1994");
});

test("disabled and read only can't be changed", async ({ page }) => {
  await open(page, "states");
  await expect(page.getByRole("textbox", { name: "Disabled" })).toBeDisabled();
  await expect(page.getByRole("textbox", { name: "Read only" })).not.toBeEditable();
  for (const at of [0, 1]) await expect(page.getByRole("button").nth(at)).toBeDisabled();
  await expect(page.getByRole("textbox", { name: "With an error" })).toHaveAttribute("aria-invalid", "true");
});

test("looks the same as Input", async ({ page }) => {
  await open(page, "form");
  const looks = (target: Locator) =>
    target.evaluate((el) => {
      const style = getComputedStyle(el);
      const { height, width, borderRadius, borderColor, backgroundColor, boxShadow } = style;
      const ring = `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`;
      return { height, width, borderRadius, borderColor, backgroundColor, boxShadow, ring, offset: style.outlineOffset };
    });
  const input = page.locator("[data-slot=input]");
  const box = page.locator("[data-slot=date-picker-input]");
  await page.addStyleTag({ content: "* { transition: none !important }" });
  expect(await looks(field(page))).toEqual(await looks(input));

  const focused = async () => {
    await input.focus();
    const expected = await looks(input);
    await box.focus();
    expect(await looks(field(page))).toEqual(expected);
    return expected.ring;
  };
  expect(await focused()).toBe(`solid 2px ${await tokenColor(page, "--tb-ring")}`);
  await page.getByRole("button", { name: "Book the visit" }).click();
  await expect(box).toHaveAttribute("aria-invalid", "true");
  // The ring is red as well while there is an error.
  expect(await focused()).toBe(`solid 2px ${await tokenColor(page, "--tb-danger")}`);
});

test("placeholder is at least 4.5:1 and the edge at least 3:1", async ({ page }) => {
  await open(page, "basic");
  expect(await textContrast(page.getByRole("textbox"))).toBeGreaterThanOrEqual(4.5);
  expect(await edgeContrast(field(page))).toBeGreaterThanOrEqual(3);
  await open(page, "states");
  expect(await edgeContrast(field(page).last())).toBeGreaterThanOrEqual(3);
});

for (const example of ["basic", "range", "form", "limits", "birthday", "language", "states"]) {
  test(`${example} has no automated accessibility problems`, async ({ page }) => {
    await open(page, example);
    // This rule is off by default. Voice control needs the words on screen in the name.
    const axe = new AxeBuilder({ page }).options({ rules: { "label-content-name-mismatch": { enabled: true } } });
    expect((await axe.analyze()).violations).toEqual([]);
  });
}

for (const timezoneId of ["Pacific/Kiritimati", "Pacific/Pago_Pago", "America/Sao_Paulo"]) {
  test(`a day stays the same day in ${timezoneId}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ timezoneId, baseURL });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.stack ?? String(error)));
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    await open(page, "range");
    await expect(sent(page, "stay")).toHaveValue("2026-12-28");
    await page.getByRole("textbox").first().fill("12/26/2026");
    await page.keyboard.press("Enter");
    await expect(sent(page, "stay")).toHaveValue("2026-12-26");
    await page.getByRole("button").click();
    await expect(page.locator("[data-range-start=true]")).toHaveAttribute("data-day", "12/26/2026");
    expect(errors).toEqual([]);
    await context.close();
  });
}

for (const example of ["basic", "range", "birthday"]) {
  test(`${example} announces what is wrong after the focus has moved on`, async ({ page }) => {
    await page.goto(`/preview/date-picker/${example}`);
    await page.locator("[data-slot=date-picker-input]").first().fill("hello");
    await page.keyboard.press("Tab");
    await expect(page.locator("[data-slot=field-error][role=alert]")).toContainText(/\w/);
  });
}
