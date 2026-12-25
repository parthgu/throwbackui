"use client";

import * as React from "react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { cn } from "cn";

/**
 * One choice out of a few. It is a radio group, so arrow keys move the choice and
 * screen readers announce it. Give it an `aria-label` or `aria-labelledby`.
 */
function SegmentedControl<Value>({
  className,
  children,
  ...props
}: Omit<RadioGroup.Props<Value>, "className"> & { className?: string }) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const thumbRef = React.useRef<HTMLSpanElement>(null);

  // The thumb follows whichever item Base UI marks as checked, so it works the same
  // whether the value is controlled or not, and when labels change width.
  React.useLayoutEffect(() => {
    const root = rootRef.current;
    const thumb = thumbRef.current;
    if (!root || !thumb) return;

    const place = () => {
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
    checked.observe(root, { subtree: true, childList: true, attributeFilter: ["data-checked"] });
    const resized = new ResizeObserver(place);
    resized.observe(root);
    return () => {
      cancelAnimationFrame(frame);
      checked.disconnect();
      resized.disconnect();
    };
  }, []);

  return (
    <RadioGroup
      ref={rootRef}
      data-slot="segmented-control"
      className={cn(
        "group/segmented tb-track relative isolate inline-flex h-10 max-w-full items-stretch rounded-(--tb-radius-control) p-[3px] font-medium tracking-(--tb-tracking) data-disabled:opacity-50",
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

function SegmentedControlItem<Value>({
  className,
  ...props
}: Omit<Radio.Root.Props<Value>, "className"> & { className?: string }) {
  return (
    <Radio.Root
      data-slot="segmented-control-item"
      className={cn(
        "flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-(--tb-radius-control) border border-transparent px-4 text-sm whitespace-nowrap text-tb-ink-muted select-none transition-colors duration-120 hover:text-tb-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-tb-ring data-checked:text-tb-ink data-disabled:cursor-default data-disabled:opacity-50 motion-reduce:transition-none forced-colors:data-checked:text-[HighlightText] forced-colors:data-checked:forced-color-adjust-none [&_svg:not([class*='size-'])]:size-4",
        // Before the thumb has been measured, the chosen item draws its own.
        "not-group-data-thumb/segmented:data-checked:tb-raised",
        className,
      )}
      {...props}
    />
  );
}

export { SegmentedControl, SegmentedControlItem };
