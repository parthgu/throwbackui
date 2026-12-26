import { expect, type Locator, type Page } from "@playwright/test";

/** The color of a token in the theme that the page is in, the way computed styles write it. */
export const tokenColor = (page: Page, token: string) =>
  page.evaluate((token) => {
    const probe = document.body.appendChild(document.createElement("i"));
    probe.style.color = `var(${token})`;
    const { color } = getComputedStyle(probe);
    probe.remove();
    return color;
  }, token);

/**
 * Focuses it and checks for the library's own ring. Browsers hide the ring after a click, so get
 * to this point with the keyboard.
 */
export async function expectFocusRing(target: Locator, token = "--tb-ring") {
  await target.focus();
  await expect(target).toBeFocused();
  await expect(target).toHaveCSS("outline-style", "solid");
  await expect(target).toHaveCSS("outline-width", "2px");
  await expect(target).toHaveCSS("outline-color", await tokenColor(target.page(), token));
}
