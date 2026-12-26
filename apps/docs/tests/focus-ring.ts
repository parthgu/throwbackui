import { expect, type Locator } from "@playwright/test";

/**
 * Focuses it and checks for the library's own ring. Browsers hide the ring after a click, so get
 * to this point with the keyboard.
 */
export async function expectFocusRing(target: Locator, color = "rgb(10, 79, 192)") {
  await target.focus();
  await expect(target).toBeFocused();
  await expect(target).toHaveCSS("outline-style", "solid");
  await expect(target).toHaveCSS("outline-width", "2px");
  await expect(target).toHaveCSS("outline-color", color);
}
