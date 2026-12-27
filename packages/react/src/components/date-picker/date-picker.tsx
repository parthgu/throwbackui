"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { Field } from "@base-ui/react/field";
import { cn } from "cn";
import {
  DateLib,
  TZDate,
  dateMatchModifiers,
  rangeContainsModifiers,
  type DateRange,
  type Matcher,
  type PropsBase,
  type PropsRange,
} from "react-day-picker";
import { Button } from "@/registry/throwbackui/ui/button";
import { Calendar, type CalendarProps } from "@/registry/throwbackui/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/throwbackui/ui/popover";

type InputProps = Pick<
  React.ComponentProps<"input">,
  | "ref"
  | "id"
  | "className"
  | "style"
  | "autoFocus"
  | "onFocus"
  | "onBlur"
  | "aria-describedby"
  | "aria-invalid"
>;

type Messages = {
  /** Names the calendar button and the open calendar. */
  choose: string;
  /** Describes the first input of a range, and names the second. */
  start: string;
  end: string;
  /** Shown when the text is not a date. */
  invalid: string;
  /** Shown when the day is disabled or out of range, or the range is too short or too long. */
  unavailable: string;
  /** Shown when the range ends before it starts. */
  order: string;
  /** Shown when only one end of the range has a date. */
  incomplete: string;
};

type DatePickerProps = Omit<PropsBase, "mode" | "required" | "role" | keyof InputProps> &
  InputProps & {
    /** The name in a form, which gets the day as `YYYY-MM-DD`. */
    name?: string;
    /** The name for the end of a range. It is `name` with `End` after it if you leave it out. */
    endName?: string;
    /** Makes the date required in a form. A range needs both dates. */
    required?: boolean;
    /** Shows the date, but it can't be changed. */
    readOnly?: boolean;
    /** Shown while the input is empty. The default is the date format, such as `MM/DD/YYYY`. */
    placeholder?: string;
    /** Formats the date after it is typed or picked. Use a format people can also type. */
    formatValue?: (date: Date) => string;
    /** The labels and error messages: `choose`, `start`, `end`, `invalid`, `unavailable`, `order` and `incomplete`. */
    messages?: Partial<Messages>;
    /** The style of the calendar's month buttons. */
    buttonVariant?: CalendarProps["buttonVariant"];
    /** Whether the calendar is open, when controlled. */
    open?: boolean;
    /** Whether the calendar is open at first. */
    defaultOpen?: boolean;
    /** Called when the calendar opens or closes. */
    onOpenChange?: (open: boolean) => void;
  } & (
    | {
        /** One date, or a range with a start and an end. */
        mode?: "single";
        /**
         * The controlled value. `null` and `undefined` mean no date, so leave the prop out for an
         * uncontrolled picker.
         */
        value?: Date | null;
        /** The initial date, which is also restored when the form is reset. */
        defaultValue?: Date | null;
        /**
         * Called with the new date as soon as it is picked or completely typed. Called with
         * `undefined` when the input loses focus and its text is empty or invalid.
         */
        onValueChange?: (date: Date | undefined) => void;
      }
    | ({
        mode: "range";
        value?: DateRange | null;
        defaultValue?: DateRange | null;
        onValueChange?: (range: DateRange | undefined) => void;
      } & Pick<PropsRange, "min" | "max" | "excludeDisabled">)
  );

/** What is in the text boxes until they are left, and why it can't be a date. */
type Typed = { days: string; boxes: ({ text: string; error?: string } | undefined)[] };

/**
 * A date input with a button that opens a Calendar. A range has two inputs.
 *
 * `ref`, `id`, `aria-*` and `data-*` go to the input. `className` and `style` go to the field
 * around it. `disabled` on its own disables the whole picker, and
 * `disabled={{ before: new Date() }}` disables days. Other props go to Calendar.
 */
function DatePicker(props: DatePickerProps) {
  const {
    ref,
    id,
    className,
    style,
    autoFocus,
    onFocus,
    onBlur,
    name,
    endName,
    required,
    readOnly,
    placeholder,
    formatValue,
    messages,
    disabled,
    mode = "single",
    value,
    defaultValue,
    onValueChange,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    ...others
  } = props;
  const [boxProps, calendarProps] = splitProps(others);
  const { locale, timeZone, numerals = "latn", startMonth, endMonth, hidden } = calendarProps;
  const { min = 0, max = Infinity, excludeDisabled } = calendarProps as PropsRange;
  const language = locale?.code ?? "en-US";
  const isRange = mode === "range";
  const hint = dateHint(language);
  const example = placeholder ?? hint;
  const words = {
    choose: isRange ? "Choose dates" : "Choose a date",
    start: "Start date",
    end: "End date",
    invalid: `Write the date as ${hint}.`,
    unavailable: "This date is not available.",
    order: "The end can't be before the start.",
    incomplete: "Add both dates.",
    ...messages,
  };

  const uid = React.useId();
  const field = React.useRef<HTMLDivElement>(null);
  const control = React.useRef<HTMLInputElement>(null);
  const [ownOpen, setOwnOpen] = React.useState(defaultOpen);
  const open = openProp ?? ownOpen;
  // The first end of a new range. It is dropped if the calendar closes before the second.
  const [draft, setDraft] = React.useState<DateRange>();
  const [ownValue, setOwnValue] = React.useState<Date | DateRange | null | undefined>(defaultValue);

  // Days are compared and submitted as text, so no time zone can move them.
  const toDay = (date?: Date) =>
    date ? lib.format(timeZone ? new TZDate(date, timeZone) : date, "yyyy-MM-dd") : "";
  const toDate = (day: string) => {
    const [year, month, date] = day.split("-").map(Number);
    return lib.newDate(year!, month! - 1, date!);
  };
  const lib = new DateLib(
    { timeZone },
    {
      isSameDay: (a, b) => toDay(a) === toDay(b),
      differenceInCalendarDays: (a, b) => (Date.parse(toDay(a)) - Date.parse(toDay(b))) / 864e5,
    },
  );
  const format =
    formatValue ??
    new Intl.DateTimeFormat(language, {
      ...gregorian,
      numberingSystem: numerals,
      dateStyle: "medium",
      timeZone,
    }).format;

  // With `value={undefined}` the picker is controlled and still empty.
  const selected = ("value" in props ? value : ownValue) ?? undefined;
  const { from, to } = selected instanceof Date ? { from: selected } : (selected ?? {});
  const dates = isRange ? [from, to] : [from];
  const days = dates.map(toDay);
  const [typed, setTyped] = React.useState<Typed>({ days: `${days}`, boxes: [] });
  // A new value from outside replaces what was typed.
  if (typed.days !== `${days}`) setTyped({ days: `${days}`, boxes: [] });
  const { boxes } = typed;
  const texts = dates.map((date, at) => boxes[at]?.text ?? (date ? format(date) : ""));
  const errors = dates.map((_, at) => boxes[at]?.error ?? "");
  const error = errors.find(Boolean);

  const change = (next: string[], nextBoxes: Typed["boxes"] = []) => {
    setTyped({ days: `${next}`, boxes: nextBoxes });
    if (`${next}` === `${days}`) return;
    const [start, end] = next.map((day) => (day ? toDate(day) : undefined));
    const result = isRange && (start || end) ? { from: start, to: end } : start;
    setOwnValue(result);
    // The props say which of the two `mode` calls for, but TypeScript can't follow that here.
    (onValueChange as ((value?: Date | DateRange) => void) | undefined)?.(result);
  };

  /**
   * Turns the text into dates, or says why it can't. While someone is `typing` in a box, it waits
   * for a complete date and leaves the text as it is.
   */
  const settle = (now = boxes, typing?: number) => {
    if (!now.length) return;
    const off = [disabled, hidden].flat() as Matcher[];
    const next = days.map((day, at) => {
      const text = now[at]?.text.trim();
      return text ? (readDate(text, language) ?? "") : text === "" ? "" : day;
    });
    const wrong = next.map((day, at) =>
      !day
        ? now[at]?.text.trim() && words.invalid
        : (dateMatchModifiers(toDate(day), off, lib) ||
            (startMonth && day.slice(0, 7) < toDay(startMonth).slice(0, 7)) ||
            (endMonth && day.slice(0, 7) > toDay(endMonth).slice(0, 7))) &&
          words.unavailable,
    );
    if (next[0] && next[1] && !wrong.some(Boolean)) {
      const range = { from: toDate(next[0]), to: toDate(next[1]) };
      const length = lib.differenceInCalendarDays(range.to, range.from);
      wrong[1] =
        length < 0
          ? words.order
          : (length < min ||
              length > max ||
              (excludeDisabled && rangeContainsModifiers(range, off, lib))) &&
            words.unavailable;
    }
    // An error goes away here, and not when the box is left. That would move a button while it is
    // being pressed, and the click would miss it.
    if (typing !== undefined) {
      const day = next[typing];
      return day && !wrong.some(Boolean) && !canGrow(now[typing]!.text, day, language)
        ? change(next, now.map((box, at) => (at === typing ? box : undefined)))
        : change(days, now);
    }
    // Right away, because a form reads the result during the same event.
    flushSync(() =>
      change(
        next.map((day, at) => (wrong[at] ? "" : day)),
        wrong.map((message, at) => (message ? { text: texts[at]!, error: message } : undefined)),
      ),
    );
  };

  const select = (picked: Date | DateRange) => {
    const next = picked instanceof Date ? [picked] : [picked.from, picked.to];
    if (isRange && !next[1]) return setDraft(picked as DateRange);
    change(next.map(toDay));
    changeOpen(false);
  };

  const changeOpen = (next: boolean) => {
    setOwnOpen(next);
    setDraft(undefined);
    onOpenChange?.(next);
  };

  React.useEffect(() => {
    const { form } = control.current!;
    const reset = () => {
      setTyped({ days: "reset", boxes: [] });
      setOwnValue(defaultValue);
    };
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  });

  // Picks up a date that was typed before React took the page over.
  React.useLayoutEffect(() => {
    const inputs = [...field.current!.querySelectorAll<HTMLInputElement>("[data-slot$=input]")];
    const early = inputs.map(({ value: text, defaultValue: old }) => (text === old ? undefined : { text }));
    if (!early.some(Boolean)) return;
    setTyped({ days: `${days}`, boxes: early });
    // Whoever has moved on already doesn't leave the box again, and leaving is what reads it.
    if (!field.current!.contains(document.activeElement))
      setTimeout(() => inputs[0]!.dispatchEvent(new FocusEvent("focusout", { bubbles: true })));
  }, []);

  const renderField = ({
    ref: controlRef,
    id: boxId,
    name: formName,
    value: fieldValue,
    disabled: isOff,
    onFocus: onFieldFocus,
    onBlur: onFieldBlur,
    onChange,
    onKeyDown,
    ...shared
  }: React.ComponentProps<"input">) => {
    const label = shared["aria-label"];
    const labelledby = shared["aria-labelledby"];
    // Moving between the text boxes, the button and the calendar stays inside the field. It only
    // hears about it early when the text can't be used.
    const crossing =
      (tellField?: React.FocusEventHandler, tell?: React.FocusEventHandler) =>
      (event: React.FocusEvent) => {
        const inside = open || event.currentTarget.contains(event.relatedTarget);
        if (!inside || (event.target as HTMLInputElement).validity?.customError)
          tellField?.({ ...event, currentTarget: control.current! });
        if (!inside) tell?.(event);
      };

    return (
      <div
        ref={(element) => {
          field.current = element;
          const half = isRange && !from !== !to && words.incomplete;
          const said = [...errors, error || half || ""];
          element?.querySelectorAll("input").forEach((input, at) => input.setCustomValidity(said[at] ?? ""));
        }}
        data-slot="date-picker"
        style={style}
        className={cn(
          "relative flex min-h-10 w-full min-w-0 cursor-text flex-wrap items-center rounded-(--tb-radius-field) border border-tb-edge-strong bg-tb-surface ps-3.5 pe-10 text-base tracking-(--tb-tracking) text-tb-ink transition-[border-color] duration-120 has-[input:focus-visible]:border-tb-ring has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-1 has-[input:focus-visible]:outline-tb-ring has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-tb-disabled has-[input:disabled]:text-tb-ink-muted has-aria-invalid:border-tb-danger has-aria-invalid:ring-1 has-aria-invalid:ring-tb-danger has-aria-invalid:has-[input:focus-visible]:border-tb-danger has-aria-invalid:has-[input:focus-visible]:outline-tb-danger motion-reduce:transition-none",
          className,
        )}
        // The space next to the second line belongs to the end of the range.
        onMouseDown={(event) => {
          if (event.target !== event.currentTarget) return;
          event.preventDefault();
          field.current!.querySelectorAll<HTMLElement>("[data-slot$=input]")[days.length - 1]!.focus();
        }}
        onFocus={crossing(onFieldFocus as React.FocusEventHandler, onFocus as React.FocusEventHandler)}
        onBlur={crossing(onFieldBlur as React.FocusEventHandler, onBlur as React.FocusEventHandler)}
      >
        {texts.map((text, at) => (
          <div
            key={at}
            // In a range each box is as wide as its text, so the dash sits in the middle. The end
            // takes the rest of the line, or a line of its own when the two don't fit on one. A
            // box that is being typed in keeps room for the example, so that nothing jumps.
            data-text={isRange ? text || example : undefined}
            data-room={isRange && (at || boxes[at]) ? example : undefined}
            suppressHydrationWarning
            className={cn(
              "relative grid h-9.5 min-w-0 overflow-hidden pe-1.5 whitespace-pre before:invisible before:content-[attr(data-text)] before:[grid-area:1/1] after:invisible after:content-[attr(data-room)] after:[grid-area:1/1]",
              at ? "grow ps-[0.87em]" : "-ms-3.5 ps-3.5",
              !isRange && "flex-1",
            )}
          >
            {at ? (
              <span aria-hidden="true" className="absolute inset-y-0 start-0 content-center">
                –
              </span>
            ) : null}
            <input
              {...(at
                ? {
                    "aria-label": label ? `${label}, ${words.end}` : words.end,
                    "aria-labelledby": labelledby && `${labelledby} ${uid}e`,
                    "aria-describedby": shared["aria-describedby"],
                  }
                : {
                    ...shared,
                    ref,
                    id: boxId,
                    "aria-describedby": cn(isRange && `${uid}s`, shared["aria-describedby"]) || undefined,
                  })}
              aria-invalid={error ? !!errors[at] : shared["aria-invalid"]}
              data-slot="date-picker-input"
              autoComplete="off"
              spellCheck={false}
              // Browsers and Node word a few languages differently. Both are right.
              suppressHydrationWarning
              placeholder={example}
              disabled={isOff}
              readOnly={readOnly}
              // One end of a range needs the other.
              required={required || !!dates[1 - at]}
              value={text}
              onChange={(event) => {
                const next = [...boxes];
                next[at] = { text: event.target.value };
                settle(next, at);
              }}
              onBlur={() => settle()}
              onKeyDown={(event) => {
                if (event.key === "Enter") settle();
                onKeyDown?.({ ...event, currentTarget: control.current! });
              }}
              className={cn(
                "absolute inset-0 size-full bg-transparent text-ellipsis outline-none placeholder:text-tb-ink-muted placeholder:opacity-100 disabled:cursor-not-allowed",
                at ? "ps-[0.87em]" : "ps-3.5",
              )}
            />
          </div>
        ))}
        {/* What a Field works with. It sees the days, not how they are written. */}
        <input
          ref={controlRef}
          value={fieldValue}
          onChange={onChange}
          disabled={isOff}
          readOnly={readOnly}
          required={required}
          onFocus={() => {
            const find = (state: string) =>
              field.current!.querySelector<HTMLElement>(`[data-slot$=input]${state}`);
            (find(":invalid") ?? find(""))!.focus();
          }}
          autoComplete="off"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-1 opacity-0"
        />
        {formName
          ? days.map((day, at) => (
              <input
                key={at}
                type="hidden"
                name={at ? (endName ?? `${formName}End`) : formName}
                value={day}
                disabled={isOff}
              />
            ))
          : null}
        <PopoverTrigger
          id={`${uid}b`}
          disabled={isOff || readOnly}
          aria-label={[words.choose, ...texts, label].filter(Boolean).join(", ")}
          aria-labelledby={labelledby && `${uid}b ${labelledby}`}
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute end-[3px] top-[3px] rounded-[calc(var(--tb-radius-field)-4px)] text-tb-ink-muted after:absolute after:-inset-1"
            />
          }
        >
          <CalendarIcon />
        </PopoverTrigger>
        <span hidden id={`${uid}s`}>
          {words.start}
        </span>
        <span hidden id={`${uid}e`}>
          {words.end}
        </span>
      </div>
    );
  };

  return (
    <Popover open={open} onOpenChange={changeOpen}>
      <Field.Control
        {...boxProps}
        ref={control}
        id={id}
        name={name}
        value={(error ? texts : days).filter(Boolean).join("/")}
        autoFocus={autoFocus}
        disabled={disabled === true}
        render={renderField}
      />
      <PopoverContent
        anchor={field}
        align="start"
        aria-label={words.choose}
        // The one day that Tab would reach: the picked day, or today.
        initialFocus={() =>
          document.querySelector<HTMLElement>(
            `[data-date-picker="${uid}"] [role=grid] button[tabindex="0"]`,
          ) ?? true
        }
        className="w-auto"
      >
        <div data-date-picker={uid}>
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
            defaultMonth={from ?? to ?? calendarProps.defaultMonth}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

// Sorts out what goes to the text box. The rest is for the calendar.
function splitProps<Props extends object>(props: Props) {
  const forBox = (name: string) => /^(aria|data)-/.test(name);
  const pick = (wanted: boolean) =>
    Object.fromEntries(Object.entries(props).filter(([name]) => forBox(name) === wanted));
  return [pick(true), pick(false) as Props] as const;
}

const gregorian = { calendar: "gregory", numberingSystem: "latn" } as const;

// A date in numbers, in parts, in the order people in that language write it.
const numberParts = (language: string) =>
  new Intl.DateTimeFormat(language, {
    ...gregorian,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts();

// How to type a date in a language, such as MM/DD/YYYY, TT.MM.JJJJ or 年/月/日.
function dateHint(language: string) {
  const names = new Intl.DisplayNames(language, { type: "dateTimeField", style: "narrow" });
  return numberParts(language)
    .map(({ type, value }) => {
      if (type === "literal") return value;
      const name = names.of(type)!;
      const letter = name[0]!.toUpperCase();
      // Scripts without capital letters use the whole word.
      return letter === letter.toLowerCase() ? name : letter.repeat(value.length);
    })
    .join("");
}

// Lower case, without accents, and with the digits 0 to 9 in every script.
const simplify = (text: string, language: string) =>
  text
    .toLocaleLowerCase(language)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f\u064b-\u0655]/g, "")
    .replace(/\p{Nd}/gu, (digit) => {
      const code = digit.codePointAt(0)!;
      let zero = code;
      while (/\p{Nd}/u.test(String.fromCodePoint(zero - 1))) zero--;
      return `${(code - zero) % 10}`;
    });

/**
 * Reads a date the way people write it in a language, and gives it as `YYYY-MM-DD`. Gives nothing
 * for text that is not a date or could mean two things.
 */
function readDate(text: string, language = "en-US") {
  const split = (from: string, by: RegExp) => simplify(from, language).match(by) ?? [];
  // Thai puts a dot inside its short months.
  const word = /[\p{L}\p{M}]+(\.[\p{L}\p{M}]+)*/gu;
  const numbers = split(text, /\d+/g);
  const words = split(text.replace(/(\d)(st|nd|rd|th)\b/gi, "$1"), word);

  // The months whose name has all of these words, or starts with them. "Sept" is only one.
  const styles = [{ dateStyle: "medium" }, { dateStyle: "long" }, { month: "long" }] as const;
  const formats = styles.map((style) => new Intl.DateTimeFormat(language, { ...gregorian, ...style }));
  const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((month) => {
    const date = new Date(2026, month - 1, 2);
    const known = split(formats.map((format) => format.format(date)).join(" "), word);
    return words.every((typed) =>
      known.some((name) => name === typed || (typed.length > 2 && name.startsWith(typed))),
    );
  });

  let order = numberParts(language)
    .map(({ type }) => type as string)
    .filter((type) => type !== "literal");
  // Four digits are always the year. A year in front means year, month, day everywhere.
  if (numbers[0]?.length === 4) order = ["year", "month", "day"];
  if (numbers.length === 2) {
    order = numbers[1]!.length === 4 ? ["day", "year"] : order.filter((part) => part !== "month");
    if (months.length === 1) {
      order.push("month");
      numbers.push(`${months[0]}`);
    }
  }
  if (numbers.length !== 3 || order.length !== 3) return;

  const [year, month, day] = ["year", "month", "day"].map((part) => numbers[order.indexOf(part)]!);
  // Two digits mean the last 80 years or the next 20.
  const first = new Date().getFullYear() - 80;
  const fullYear = year!.length === 2 ? first + ((+year! - (first % 100) + 100) % 100) : year;
  const iso = `${fullYear}-${month!.padStart(2, "0")}-${day!.padStart(2, "0")}`;
  const date = new Date(`${iso}T00:00Z`);
  // The 30th of February would become a day in March.
  const isReal =
    /^[1-9]\d{3}(-\d\d){2}$/.test(iso) &&
    !Number.isNaN(+date) &&
    date.toISOString().startsWith(iso);
  return isReal && months.includes(+month!) ? iso : undefined;
}

// Whether more digits could make it another day: 2026-12-2 the 25th, or 12/25/20 the year 2026.
const canGrow = (text: string, day: string, language: string) =>
  readDate(`${text}0`, language) || (/^20(19|20)/.test(day) && readDate(`${text}00`, language));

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
    >
      <path d="M2.5 4.5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1zM2.5 7h11M5.5 2v3M10.5 2v3" />
    </svg>
  );
}

export { DatePicker, type DatePickerProps };
