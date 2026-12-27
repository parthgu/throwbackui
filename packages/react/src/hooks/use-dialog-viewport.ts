"use client";

import * as React from "react";

const controls = "a[href], button, input, select, textarea, [tabindex='0']";

/**
 * For the element around the panel of a dialog. It keeps the panel above the keyboard of a phone,
 * and decides what gets focus first. Put the `ref` on the element, and give the panel `initialFocus`.
 */
export function useDialogViewport() {
  const viewport = React.useRef<HTMLDivElement>(null);
  const ref = React.useCallback((element: HTMLDivElement | null) => {
    viewport.current = element;
    return stayAboveKeyboard(element);
  }, []);
  const initialFocus = React.useCallback(
    (openedBy: string) => firstFocus(viewport.current, openedBy),
    [],
  );
  return { ref, initialFocus };
}

/**
 * The first field or button, as usual. The panel itself on a touch screen, where a field would open
 * the keyboard. When a long text has only buttons after it, or nothing, it is the part that scrolls,
 * so the text is read from the top and the arrow keys move it.
 */
function firstFocus(viewport: HTMLElement | null, openedBy: string) {
  const panel = viewport?.querySelector<HTMLElement>("[role=dialog], [role=alertdialog]");
  if (!panel || openedBy === "touch") return panel;
  const first = panel.querySelector(controls);
  const scroller = panel.querySelector<HTMLElement>("[data-slot=drawer-content]") ?? panel;
  const isLong = scroller.scrollHeight > scroller.clientHeight;
  const isText = !first || first.closest("[data-slot$=-footer], [data-slot$=-close]");
  return isLong && isText ? scroller : true;
}

/**
 * Phones slide the keyboard over the page without telling CSS, so the part that is still visible
 * is measured. Zooming in changes the same numbers, and there the dialog has to stay as it is.
 */
function stayAboveKeyboard(element: HTMLElement | null) {
  const visible = window.visualViewport;
  if (!element || !visible) return;
  const update = () => {
    if (visible.scale > 1.01) return;
    element.style.setProperty("--tb-visible-top", `${visible.offsetTop}px`);
    element.style.setProperty("--tb-visible-height", `${visible.height}px`);
  };
  update();
  visible.addEventListener("resize", update);
  visible.addEventListener("scroll", update);
  return () => {
    visible.removeEventListener("resize", update);
    visible.removeEventListener("scroll", update);
  };
}
