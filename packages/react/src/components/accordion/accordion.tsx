"use client";

import * as React from "react";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { cn } from "cn";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

const HeadingContext = React.createContext<2 | 3 | 4 | 5 | 6>(3);

function Accordion({
  className,
  headingLevel = 3,
  ...props
}: Omit<AccordionPrimitive.Root.Props, "className"> & {
  className?: string;
  /** The heading level of every trigger. Use one below the heading that comes before it. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}) {
  return (
    <HeadingContext value={headingLevel}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        className={cn(
          "flex w-full flex-col text-base tracking-(--tb-tracking) text-tb-ink",
          className,
        )}
        {...props}
      />
    </HeadingContext>
  );
}

function AccordionItem({
  className,
  ...props
}: Omit<AccordionPrimitive.Item.Props, "className"> & { className?: string }) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-tb-line not-last:border-b", className)}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: Omit<AccordionPrimitive.Trigger.Props, "className"> & { className?: string }) {
  const Heading = `h${React.use(HeadingContext)}` as const;

  return (
    // Wider than its text on both sides, so the focus ring fits between the lines and around the text.
    <AccordionPrimitive.Header render={<Heading />} className="-mx-1.5 flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex min-h-12 min-w-0 flex-1 cursor-pointer items-start justify-between gap-4 rounded-[8px] px-1.5 py-3 text-start font-medium wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-tb-ring data-disabled:cursor-default data-disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
        <svg
          data-slot="accordion-trigger-icon"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="-me-1.5 size-6 shrink-0 rounded-full text-tb-ink-muted transition-[rotate] duration-200 ease-out group-not-data-disabled/accordion-trigger:group-hover/accordion-trigger:bg-tb-track group-not-data-disabled/accordion-trigger:group-hover/accordion-trigger:text-tb-ink group-data-panel-open/accordion-trigger:rotate-180 forced-colors:text-[CanvasText] motion-reduce:transition-none"
        >
          <path d="m8 10.5 4 4 4-4" />
        </svg>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: Omit<AccordionPrimitive.Panel.Props, "className"> & { className?: string }) {
  return (
    // Wider than its text on both sides, so the focus ring of a link inside is not cut off.
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="-mx-1.5 h-(--accordion-panel-height) overflow-hidden px-1.5 transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div
        className={cn(
          "pt-1 pb-4 wrap-anywhere text-tb-ink-muted [&_a]:rounded-[4px] [&_a]:text-tb-link [&_a]:underline [&_a]:underline-offset-3 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-3 [&_a]:focus-visible:outline-tb-ring [&_p:not(:last-child)]:mb-3",
          className,
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
