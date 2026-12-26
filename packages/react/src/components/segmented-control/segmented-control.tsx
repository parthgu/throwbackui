"use client";

import * as React from "react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { cn } from "cn";
import { useFormReset } from "@/registry/throwbackui/hooks/use-form-reset";

/**
 * One choice out of a few. It is a radio group, so arrow keys move the choice and
 * screen readers announce it. Give it an `aria-label` or `aria-labelledby`.
 */
function SegmentedControl<Value>({
  className,
  children,
  ref,
  ...props
}: Omit<RadioGroup.Props<Value>, "className"> & { className?: string }) {
  const thumbRef = React.useRef<HTMLSpanElement>(null);
  const [key, resetRef] = useFormReset(ref);

  // The thumb follows whichever item Base UI marks as checked, so it works the same
  // whether the value is controlled or not, and when labels change width.
  React.useLayoutEffect(() => {
    const thumb = thumbRef.current;
    const root = thumb?.parentElement;
    if (!root || !thumb) return;

    const place = () => {
      // Labels stay on one line until that no longer fits, and then they wrap.
      root.removeAttribute("data-tight");
      root.toggleAttribute("data-tight", root.scrollWidth > root.clientWidth);

      const item = root.querySelector<HTMLElement>("[role=radio][data-checked]");
      root.toggleAttribute("data-thumb", Boolean(item));
      if (!item) return;
      thumb.style.width = `${item.offsetWidth}px`;
      thumb.style.translate = `${item.offsetLeft}px`;
    };

    place();
    // Turn sliding on only after the first position, so it doesn't fly in on load.
    const frame = requestAnimationFrame(() => thumb.setAttribute("data-ready", ""));
    const checked = new MutationObserver(place);
    checked.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributeFilter: ["data-checked"],
    });
    const resized = new ResizeObserver(place);
    resized.observe(root);
    return () => {
      cancelAnimationFrame(frame);
      checked.disconnect();
      resized.disconnect();
    };
  }, [key]);

  return (
    <RadioGroup
      key={key}
      ref={resetRef}
      data-slot="segmented-control"
      className={cn(
        "group/segmented tb-track aria-invalid:outline-1 aria-invalid:outline-tb-danger aria-invalid:[--tb-edge:var(--tb-danger)] relative isolate inline-flex min-h-10 max-w-full items-stretch rounded-(--tb-radius-control) p-[3px] font-medium tracking-(--tb-tracking) data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span
        ref={thumbRef}
        aria-hidden="true"
        data-slot="segmented-control-thumb"
        className="tb-raised absolute inset-y-[3px] left-0 -z-10 hidden rounded-(--tb-radius-control) transition-none duration-200 ease-out group-data-thumb/segmented:block motion-safe:data-ready:transition-[translate,width] forced-colors:bg-[Highlight]"
      />
      {children}
    </RadioGroup>
  );
}

/** One option. It needs a `value`, and an `aria-label` if it only shows an icon. */
function SegmentedControlItem<Value>({
  className,
  children,
  ...props
}: Omit<Radio.Root.Props<Value>, "className"> & { className?: string }) {
  return (
    <Radio.Root
      data-slot="segmented-control-item"
      // In a Field, Base UI also gives every option the name and the help text of the whole group.
      // Screen readers would then say those instead of the option.
      render={(option) => (
        <span
          {...option}
          aria-labelledby={props["aria-labelledby"]}
          aria-describedby={props["aria-describedby"]}
        />
      )}
      className={cn(
        // Every option is as wide as the others. The columns are space around the label, which
        // gives way before a longer label would run into the next one.
        "grid flex-1 cursor-pointer grid-cols-[minmax(0.375rem,1rem)_auto_minmax(0.375rem,1rem)] items-center rounded-(--tb-radius-control) border border-transparent text-center text-sm whitespace-nowrap text-tb-ink-muted select-none transition-[color] duration-120 group-data-tight/segmented:flex-auto group-data-tight/segmented:grid-cols-[4px_auto_4px] group-data-tight/segmented:leading-tight group-data-tight/segmented:wrap-anywhere group-data-tight/segmented:whitespace-normal hover:text-tb-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring data-checked:text-tb-ink data-disabled:cursor-default not-group-data-disabled/segmented:data-disabled:opacity-50 motion-reduce:transition-none forced-colors:data-checked:text-[HighlightText] forced-colors:data-checked:forced-color-adjust-none [&_svg:not([class*='size-'])]:size-4",
        // Before the thumb has been measured, the chosen item draws its own.
        "not-group-data-thumb/segmented:data-checked:tb-raised",
        className,
      )}
      {...props}
    >
      <span className="col-start-2 flex items-center justify-center gap-1.5">{children}</span>
    </Radio.Root>
  );
}

export { SegmentedControl, SegmentedControlItem };
