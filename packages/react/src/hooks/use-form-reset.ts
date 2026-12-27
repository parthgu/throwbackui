"use client";

import * as React from "react";

/**
 * Resetting a form only puts back what the browser keeps itself. A control that keeps its own
 * state takes this `key` and `ref`, and then starts again with its default value. If it had focus,
 * it keeps it.
 */
export function useFormReset<Target extends HTMLElement>(
  ref?: React.Ref<Target>,
  shouldReset?: (element: Target) => boolean,
) {
  const [key, setKey] = React.useState(0);
  const check = React.useRef(shouldReset);
  const restore = React.useRef<() => void>(undefined);
  React.useLayoutEffect(() => {
    check.current = shouldReset;
  });
  React.useLayoutEffect(() => {
    restore.current?.();
    restore.current = undefined;
  }, [key]);

  const setRef = React.useCallback(
    (element: Target | null) => {
      const clean = typeof ref === "function" ? ref(element) : undefined;
      if (ref && typeof ref === "object") ref.current = element;

      const form = formOf(element);
      const onReset = (event: Event) => {
        // Later, because the page can still call the reset off.
        setTimeout(() => {
          if (event.defaultPrevented || !element?.isConnected) return;
          if (!(check.current?.(element) ?? true)) return;
          restore.current = rememberFocus(form!);
          setKey((last) => last + 1);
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

/** The form a control belongs to. It can be outside the form, and name it with `form`. */
function formOf(element: HTMLElement | null) {
  if (!element) return null;
  if (element instanceof HTMLInputElement) return element.form;
  // What is sent is in a hidden input, which is in the control or right after it.
  const next = element.nextElementSibling;
  const input = next instanceof HTMLInputElement ? next : element.querySelector("input");
  return input?.form ?? element.closest("form");
}

/** Returns a function that focuses the same control again, if a new element has replaced it. */
function rememberFocus(form: HTMLFormElement) {
  const focused = document.activeElement as HTMLElement | null;
  if (!focused || focused === document.body) return;
  const { slot } = focused.dataset;
  const same = slot ? `[data-slot="${slot}"]` : focused.tagName;
  const scope = form.contains(focused) ? form : document;
  const index = [...scope.querySelectorAll(same)].indexOf(focused);
  return () => {
    if (focused.isConnected) return;
    scope.querySelectorAll<HTMLElement>(same)[index]?.focus({ preventScroll: true });
  };
}
