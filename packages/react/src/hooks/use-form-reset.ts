"use client";

import * as React from "react";

/**
 * Resetting a form only puts back what the browser keeps itself. A control that keeps its own
 * state takes this `key` and `ref`, and then starts again with its default value.
 */
export function useFormReset<Target extends HTMLElement>(
  ref?: React.Ref<Target>,
  shouldReset?: (element: Target) => boolean,
) {
  const [key, setKey] = React.useState(0);
  const check = React.useRef(shouldReset);
  React.useLayoutEffect(() => {
    check.current = shouldReset;
  });

  const setRef = React.useCallback(
    (element: Target | null) => {
      const clean = typeof ref === "function" ? ref(element) : undefined;
      if (ref && typeof ref === "object") ref.current = element;

      const form = element instanceof HTMLInputElement ? element.form : element?.closest("form");
      const onReset = (event: Event) => {
        // Later, because the page can still call the reset off.
        setTimeout(() => {
          if (event.defaultPrevented || !element?.isConnected) return;
          if (check.current?.(element) ?? true) setKey((last) => last + 1);
        });
      };
      form?.addEventListener("reset", onReset);

      return () => {
        form?.removeEventListener("reset", onReset);
        if (typeof clean === "function") clean();
        else if (typeof ref === "function") ref(null);
        else if (ref) ref.current = null;
      };
    },
    [ref],
  );

  return [key, setRef] as const;
}
