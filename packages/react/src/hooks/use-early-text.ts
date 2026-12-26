"use client";

import * as React from "react";

/**
 * Keeps text that was typed before React took the page over. An input that manages its own value
 * would put the old one back, so this types the text again. Put the `ref` on the input.
 */
export function useEarlyText() {
  const ref = React.useRef<HTMLInputElement>(null);

  React.useLayoutEffect(() => {
    const input = ref.current;
    if (!input || input.value === input.defaultValue) return;
    const typed = input.value;

    // Later, because React doesn't handle events yet.
    const timer = setTimeout(() => {
      const focused = document.activeElement as HTMLElement | null;
      // React ignores the event unless the value changes without it knowing.
      input.value = input.defaultValue;
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, typed);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      if (focused === input) return;

      // Whoever has moved on already stays there, and the input still finds out that they left.
      setTimeout(() => {
        const taken = document.activeElement as HTMLElement | null;
        if (taken === focused) input.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
        else if (focused && focused !== document.body) focused.focus();
        else taken?.blur();
      });
    });
    return () => clearTimeout(timer);
  }, []);

  return ref;
}
