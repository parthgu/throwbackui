"use client";

import * as React from "react";
import { cn } from "cn";
import type { DateRange, PropsBase } from "react-day-picker";
import { Button } from "@/registry/throwbackui/ui/button";
import { Calendar, type CalendarProps } from "@/registry/throwbackui/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/throwbackui/ui/popover";

type DatePickerProps = Omit<PropsBase, "mode" | "required" | "className" | "id" | "role"> & {
  id?: string;
  className?: string;
  /** Shown until a date is picked. */
  placeholder?: string;
  /** Names the calendar for screen readers while it is open. */
  calendarLabel?: string;
  /** Turns the picked dates into text. The default follows `locale`. */
  formatValue?: (from: Date, to?: Date) => string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
} & (
    | {
        mode?: "single";
        selected?: Date;
        onSelect?: (date: Date | undefined) => void;
      }
    | {
        mode: "range";
        selected?: DateRange;
        onSelect?: (range: DateRange | undefined) => void;
      }
  );

/**
 * A button that opens a Calendar, for one date or a range.
 *
 * It takes the same props as Calendar. `disabled` on its own turns the whole
 * picker off, and `disabled={{ before: new Date() }}` turns off days.
 * Name it with a `<label>` for its `id`, or with `aria-label` or `aria-labelledby`.
 */
function DatePicker({
  id,
  className,
  placeholder,
  calendarLabel,
  formatValue,
  disabled,
  mode = "single",
  selected,
  onSelect,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  "aria-invalid": ariaInvalid,
  ...calendarProps
}: DatePickerProps) {
  const valueId = React.useId();
  const [open, setOpen] = React.useState(false);
  const isRange = mode === "range";
  const { from, to } = toRange(selected);
  const text = from
    ? (formatValue ?? defaultFormat(calendarProps.locale?.code))(from, to)
    : (placeholder ?? (isRange ? "Pick dates" : "Pick a date"));

  const select = (value: Date | DateRange | undefined) => {
    // The props say which of the two `mode` calls for, but TypeScript can't follow that here.
    (onSelect as ((value: Date | DateRange | undefined) => void) | undefined)?.(value);
    // A range needs a second click, so stay open until it has both ends.
    if (!isRange || toRange(value).to) setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        id={id}
        disabled={disabled === true}
        // A label would replace the date as the button's name, so add the date back.
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby ? `${ariaLabelledby} ${valueId}` : undefined}
        aria-describedby={
          cn(ariaDescribedby, !ariaLabelledby && (id || ariaLabel) && valueId) || undefined
        }
        render={
          <Button
            // A flat field, like Input.
            variant="ghost"
            data-slot="date-picker"
            data-empty={from ? undefined : ""}
            aria-invalid={ariaInvalid}
            className={cn(
              "w-full min-w-0 justify-start rounded-(--tb-radius-field) border-tb-edge-strong bg-tb-surface px-3.5 font-normal hover:border-tb-edge-strong hover:bg-tb-surface active:border-tb-edge-strong active:bg-tb-surface aria-expanded:border-tb-edge-strong aria-expanded:bg-tb-surface data-empty:text-tb-ink-muted aria-invalid:border-tb-danger aria-invalid:hover:border-tb-danger aria-invalid:ring-1 aria-invalid:ring-tb-danger",
              className,
            )}
          />
        }
      >
        <CalendarIcon />
        <span id={valueId} className="truncate">
          {text}
        </span>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        aria-label={calendarLabel ?? (isRange ? "Choose dates" : "Choose a date")}
        // The one day that Tab would reach: the picked day, or today.
        initialFocus={() =>
          document.querySelector<HTMLElement>(
            `[data-date-picker="${valueId}"] [role=grid] button[tabindex="0"]`,
          ) ?? true
        }
        className="w-auto"
      >
        <div data-date-picker={valueId}>
          <PickerCalendar
            {...calendarProps}
            {...({ mode, selected, onSelect: select, resetOnSelect: isRange } as CalendarProps)}
            disabled={disabled}
            shownFirst={from}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

/**
 * Keeps track of the month so its name can be read out. NVDA also needs the
 * application role here, or it keeps the arrow keys for itself.
 */
function PickerCalendar({
  shownFirst,
  month: monthProp,
  onMonthChange,
  ...props
}: CalendarProps & { shownFirst?: Date }) {
  const [ownMonth, setOwnMonth] = React.useState(
    () => props.defaultMonth ?? shownFirst ?? props.today ?? new Date(),
  );
  const month = monthProp ?? ownMonth;
  const name = month.toLocaleDateString(props.locale?.code ?? "en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <Calendar
      role="application"
      aria-label={`Calendar, ${name}`}
      {...props}
      month={month}
      onMonthChange={(next) => {
        setOwnMonth(next);
        onMonthChange?.(next);
      }}
    />
  );
}

function toRange(value: Date | DateRange | undefined): Partial<DateRange> {
  return value instanceof Date ? { from: value } : (value ?? {});
}

function defaultFormat(locale = "en-US") {
  const format = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });
  return (from: Date, to?: Date) => (to ? format.formatRange(from, to) : format.format(from));
}

function CalendarIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-tb-ink-muted"
    >
      <path d="M2.5 4.5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1zM2.5 7h11M5.5 2v3M10.5 2v3" />
    </svg>
  );
}

export { DatePicker, type DatePickerProps };
