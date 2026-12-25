"use client";

import * as React from "react";
import { cn } from "cn";
import {
  defaultLocale,
  useDayPicker,
  type DateRange,
  type PropsBase,
  type PropsRange,
  type RootProps,
} from "react-day-picker";
import { Button } from "@/registry/throwbackui/ui/button";
import { Calendar, type CalendarProps } from "@/registry/throwbackui/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/throwbackui/ui/popover";

type ButtonProps = Pick<
  React.ComponentProps<"button">,
  "ref" | "id" | "className" | "style" | "onFocus" | "onBlur" | "aria-describedby" | "aria-invalid"
>;

type DatePickerProps = Omit<PropsBase, "mode" | "required" | "role" | keyof ButtonProps> &
  ButtonProps & {
    /** Shown until a date is picked. */
    placeholder?: string;
    /** Names the open calendar for screen readers. */
    calendarLabel?: string;
    /** Turns the picked dates into text. The default follows `locale`, `timeZone` and `numerals`. */
    formatValue?: (from: Date, to?: Date) => string;
  } & (
    | {
        mode?: "single";
        selected?: Date;
        onSelect?: (date: Date) => void;
      }
    | ({
        mode: "range";
        selected?: DateRange;
        /** Called once both ends are picked. */
        onSelect?: (range: { from: Date; to: Date }) => void;
      } & Pick<PropsRange, "min" | "max" | "excludeDisabled">)
  );

/**
 * A button that opens a Calendar, for one date or a range.
 *
 * Pass `selected` and `onSelect` to control it, or neither to let it keep the date.
 * Picking the chosen day again keeps it. To clear the date, set `selected` to undefined.
 *
 * Name it with a `<label>` for its `id`, or with `aria-label` or `aria-labelledby`.
 * `disabled` on its own turns the whole picker off, and `disabled={{ before: new Date() }}`
 * turns off days. `ref`, `className`, `style`, focus events and `data-*` go to the button,
 * and everything else goes to Calendar.
 */
function DatePicker(props: DatePickerProps) {
  const {
    ref,
    id,
    className,
    style,
    onFocus,
    onBlur,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    "aria-describedby": ariaDescribedby,
    "aria-invalid": ariaInvalid,
    placeholder,
    calendarLabel,
    formatValue,
    disabled,
    mode = "single",
    selected: selectedProp,
    onSelect,
    ...rest
  } = props;
  const [dataProps, calendarProps] = splitDataProps(rest);
  const valueId = React.useId();
  const [open, setOpen] = React.useState(false);
  const [ownValue, setOwnValue] = React.useState<Date | DateRange>();
  // The first end of a new range. It is dropped if the picker closes before the second.
  const [draft, setDraft] = React.useState<DateRange>();

  const isRange = mode === "range";
  // With `selected={undefined}` the picker is controlled and still empty.
  const selected = "selected" in props ? selectedProp : ownValue;
  const { from, to } = toRange(selected);
  const text = from
    ? (formatValue ?? defaultFormat(calendarProps))(from, to)
    : (placeholder ?? (isRange ? "Pick dates" : "Pick a date"));

  const changeOpen = (next: boolean) => {
    setOpen(next);
    setDraft(undefined);
  };

  const select = (value: Date | DateRange) => {
    if (!(value instanceof Date) && !(value.from && value.to)) return setDraft(value);
    setOwnValue(value);
    // The props say which of the two `mode` calls for, but TypeScript can't follow that here.
    (onSelect as ((value: Date | DateRange) => void) | undefined)?.(value);
    changeOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={changeOpen}>
      <PopoverTrigger
        ref={ref}
        id={id}
        style={style}
        onFocus={onFocus}
        onBlur={onBlur}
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
            {...dataProps}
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
        {/* A few languages word a range differently in Node and Safari. Both are right. */}
        <span id={valueId} className="truncate" suppressHydrationWarning>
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
          <Calendar
            // NVDA keeps the arrow keys for itself without this role.
            role="application"
            {...calendarProps}
            {...({
              mode,
              selected: draft ?? selected,
              onSelect: select,
              required: true,
              resetOnSelect: isRange,
            } as CalendarProps)}
            disabled={disabled}
            defaultMonth={from ?? calendarProps.defaultMonth}
            components={{ Root: PickerCalendarRoot, ...calendarProps.components }}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** Names the calendar after the month on screen, in the words of its own caption. */
function PickerCalendarRoot({ rootRef, ...props }: RootProps) {
  const { months, formatters, dayPickerProps } = useDayPicker();
  const { timeZone, numerals } = dayPickerProps;
  const locale = { ...defaultLocale, ...dayPickerProps.locale };
  const label = months
    .map((month) => formatters.formatCaption(month.date, { locale, timeZone, numerals }))
    .join(", ");
  return <div data-slot="calendar" ref={rootRef} {...props} aria-label={label} />;
}

function splitDataProps<Props extends object>(props: Props) {
  const isData = ([name]: [string, unknown]) => name.startsWith("data-");
  const entries = Object.entries(props);
  return [
    Object.fromEntries(entries.filter(isData)),
    Object.fromEntries(entries.filter((entry) => !isData(entry))) as Props,
  ] as const;
}

function toRange(value: Date | DateRange | undefined): Partial<DateRange> {
  return value instanceof Date ? { from: value } : (value ?? {});
}

/** The same days, digits and year as the grid, whatever the locale usually uses. */
function defaultFormat({
  locale,
  timeZone,
  numerals = "latn",
}: Pick<PropsBase, "locale" | "timeZone" | "numerals">) {
  const format = new Intl.DateTimeFormat(locale?.code ?? "en-US", {
    dateStyle: "medium",
    calendar: "gregory",
    numberingSystem: numerals,
    timeZone,
  });
  // Node and browsers put different spaces around the dash.
  return (from: Date, to?: Date) =>
    (to ? format.formatRange(from, to) : format.format(from)).replace(/\s+/g, " ");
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
