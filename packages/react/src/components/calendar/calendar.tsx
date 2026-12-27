"use client";

import * as React from "react";
import { useDirection } from "@base-ui/react/direction-provider";
import { cn } from "cn";
import {
  DayPicker,
  Nav,
  defaultLocale,
  getDefaultClassNames,
  useDayPicker,
  type ChevronProps,
  type DayButton,
  type Locale,
  type Modifiers,
  type RootProps,
} from "react-day-picker";
import { Button, buttonVariants } from "@/registry/throwbackui/ui/button";

// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  /** The variant of the previous and next buttons. The default in shadcn/ui is `ghost`. */
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
};

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "secondary",
  locale,
  formatters,
  labels,
  components,
  today,
  dir,
  ...props
}: CalendarProps) {
  const direction = useDirection();
  const inBrowser = React.useSyncExternalStore(noChanges, () => true, () => false);
  const defaults = getDefaultClassNames();
  const navButton = cn(
    buttonVariants({ variant: buttonVariant, size: "icon" }),
    // As wide as a day at most, so that the month still fits between them with large text.
    "aspect-square h-auto w-[calc(100%/7)] max-w-10 aria-disabled:pointer-events-none aria-disabled:opacity-50",
  );

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar p-3 tracking-(--tb-tracking) text-tb-ink [--cell-size:2.75rem] in-data-[slot=popover-content]:p-0",
        className,
      )}
      captionLayout={captionLayout}
      // Otherwise the arrow keys would only follow the prop, and not the page.
      dir={dir ?? (direction === "rtl" ? direction : undefined)}
      locale={locale}
      // A page built last week has last week's today in it, so the dot waits for the browser.
      today={today ?? (inBrowser || !(props.month ?? props.defaultMonth) ? undefined : new Date(0))}
      formatters={{
        // The same default as DayPicker, so the server and the browser agree.
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code ?? "en-US", { month: "short" }),
        ...formatters,
      }}
      // A locale brings its own labels.
      labels={{ ...(locale ? {} : { labelDayButton }), ...labels }}
      classNames={{
        root: cn("w-fit max-w-full", defaults.root),
        months: cn("relative flex flex-col gap-6 md:flex-row", defaults.months),
        // Seven days across. They shrink together when there is less room.
        month: cn("@container flex w-[calc(var(--cell-size)*7)] max-w-full flex-col gap-3", defaults.month),
        nav: cn(
          "pointer-events-none absolute inset-x-0 top-0 z-10 flex min-h-10 items-center justify-between *:pointer-events-auto",
          defaults.nav,
        ),
        button_previous: cn(navButton, defaults.button_previous),
        button_next: cn(navButton, defaults.button_next),
        month_caption: cn(
          "flex min-h-10 w-full items-center justify-center px-[calc(100%/7)] text-center",
          defaults.month_caption,
        ),
        dropdowns: cn("flex items-center justify-center gap-1", defaults.dropdowns),
        dropdown_root: cn(
          "relative flex h-9 items-center rounded-(--tb-radius-field) px-2 hover:bg-tb-sunken has-focus-visible:outline-2 has-focus-visible:outline-tb-ring",
          defaults.dropdown_root,
        ),
        dropdown: cn(
          "absolute inset-0 w-full cursor-pointer text-base opacity-0",
          defaults.dropdown,
        ),
        caption_label: cn(
          "flex items-center gap-1 text-base font-medium select-none [&>svg]:size-4 [&>svg]:text-tb-ink-muted",
          defaults.caption_label,
        ),
        month_grid: cn("w-full border-collapse", defaults.month_grid),
        weekdays: cn("flex", defaults.weekdays),
        weekday: cn(
          "flex-1 py-1 text-center text-[length:min(0.875rem,6cqi)]/5 font-normal text-tb-ink-muted select-none",
          defaults.weekday,
        ),
        week: cn("mt-0.5 flex w-full", defaults.week),
        week_number_header: cn("w-9 shrink-0", defaults.week_number_header),
        week_number: cn(
          "flex w-9 shrink-0 items-center justify-center text-sm text-tb-ink-muted select-none",
          defaults.week_number,
        ),
        day: cn(
          "relative aspect-square min-w-0 flex-1 p-0 text-center select-none",
          // The band starts and ends in the middle of the two picked days. It is left
          // out when both are the same day, and at the end of a row.
          String.raw`[&.rdp-range\_start:not(.rdp-range\_end,:last-child)]:bg-linear-to-r [&.rdp-range\_start:not(.rdp-range\_end,:last-child)]:rtl:bg-linear-to-l`,
          String.raw`[&.rdp-range\_end:not(.rdp-range\_start,:first-child)]:bg-linear-to-l [&.rdp-range\_end:not(.rdp-range\_start,:first-child)]:rtl:bg-linear-to-r`,
          defaults.day,
        ),
        range_start: cn("z-1 from-transparent from-50% to-tb-soft to-50%", defaults.range_start),
        range_middle: cn(
          "bg-tb-soft first:rounded-s-full last:rounded-e-full",
          defaults.range_middle,
        ),
        range_end: cn("z-1 from-transparent from-50% to-tb-soft to-50%", defaults.range_end),
        today: defaults.today,
        outside: cn("text-tb-ink-muted", defaults.outside),
        disabled: cn("opacity-40", defaults.disabled),
        hidden: cn("invisible", defaults.hidden),
        ...classNames,
      }}
      components={{
        Root: CalendarRoot,
        Nav: CalendarNav,
        Chevron: CalendarChevron,
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  );
}

const noChanges = () => () => {};

/** DayPicker says "25th". The plain number matches what is on screen, which voice control needs. */
function labelDayButton(date: Date, modifiers: Modifiers) {
  const day = date.toLocaleDateString("en-US", { dateStyle: "full" });
  return `${modifiers.today ? "Today, " : ""}${day}${modifiers.selected ? ", selected" : ""}`;
}

/** With a role it needs a name, so it gets the month on screen, in the words of its caption. */
function CalendarRoot({ rootRef, ...props }: RootProps) {
  const { months, formatters, dayPickerProps } = useDayPicker();
  const { timeZone, numerals } = dayPickerProps;
  const locale = { ...defaultLocale, ...dayPickerProps.locale };
  const caption = months
    .map((month) => formatters.formatCaption(month.date, { locale, timeZone, numerals }))
    .join(", ");
  return (
    <div
      data-slot="calendar"
      ref={rootRef}
      {...props}
      aria-label={props["aria-label"] ?? (props.role && !props["aria-labelledby"] ? caption : undefined)}
    />
  );
}

/** Two buttons are not worth a landmark, and a page can have several calendars. */
function CalendarNav(props: React.ComponentProps<typeof Nav>) {
  return <Nav {...props} role="none" aria-label={undefined} />;
}

function CalendarChevron({ className, orientation = "down" }: ChevronProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "size-4",
        orientation === "left" && "rotate-90 rtl:-rotate-90",
        orientation === "right" && "-rotate-90 rtl:rotate-90",
        orientation === "up" && "rotate-180",
        className,
      )}
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & {
  /** The language for `data-day`. The default is the calendar's own. */
  locale?: Partial<Locale>;
}) {
  const { dayPickerProps } = useDayPicker();
  const language = (locale ?? dayPickerProps.locale)?.code ?? "en-US";
  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  const inMiddle = Boolean(modifiers.range_middle);
  const picked = Boolean(modifiers.selected) && !inMiddle;

  return (
    <Button
      ref={ref}
      // Gel only on the picked day, or on the two ends of a range.
      variant={picked ? "default" : "ghost"}
      data-day={day.date.toLocaleDateString(language)}
      data-selected-single={picked && !modifiers.range_start && !modifiers.range_end}
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "size-full flex-col gap-1 p-0 text-[length:min(1rem,8cqi)] leading-none font-normal focus-visible:z-10 focus-visible:outline-offset-1 [&>span]:text-xs [&>span]:opacity-80",
        picked && "font-medium",
        // Forced colors drop backgrounds, so picked days use the system's own highlight.
        modifiers.selected &&
          "forced-colors:bg-[Highlight] forced-colors:bg-none forced-colors:text-[HighlightText] forced-colors:shadow-none forced-colors:forced-color-adjust-none forced-colors:before:hidden",
        !picked && "text-inherit",
        inMiddle && "hover:border-transparent hover:bg-tb-soft-hover active:border-transparent active:bg-tb-soft-hover",
        // Today is a small dot under the number, in the color of the number.
        modifiers.today &&
          "after:absolute after:bottom-[14%] after:left-1/2 after:size-[4px] after:-translate-x-1/2 after:rounded-full after:border-2 after:border-current",
        className,
      )}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton, type CalendarProps };
