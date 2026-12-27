import type { ComponentMeta } from "../../meta";

export default {
  title: "Calendar",
  group: "Pickers",
  description: "A month view for picking one date, several dates or a range.",
  use: [
    "When seeing the whole month helps, for example to check weekdays, availability or the length of a stay.",
    "When the calendar should stay visible, next to a list of time slots or a booking summary.",
    "To pick several separate days, which Date Picker doesn't support.",
  ],
  avoid: [
    "For a date in a form, use Date Picker. It takes up less space, and people can type the date.",
    "For a date people already know, such as a date of birth, use Date Picker so they can type it.",
    "For a few preset periods, such as this week or this month, use Segmented Control.",
  ],
  examples: [
    { name: "basic", title: "One day", description: "A dot marks today. Clicking the selected day again clears it, unless you add `required`." },
    { name: "range", title: "A range over two months", description: "The first click sets the start and the second sets the end. The months stack on small screens." },
    { name: "multiple", title: "Multiple days", description: "This example disables the remaining days once five are picked. With `max` instead, picking one more day starts a new selection." },
    { name: "dropdowns", title: "Month and year dropdowns", description: "For dates far from today. `startMonth` and `endMonth` set the years in the list." },
    { name: "disabled", title: "Disabled days", description: "`disabled` accepts weekdays, single dates, ranges, everything before or after a date, or a function." },
    { name: "language", title: "Localization", description: "The locale sets the month and weekday names, the first day of the week and the screen reader text. Set `dir` and `numerals` separately." },
  ],
  customize: [
    { text: "The calendar has no border or background. Add them with classes when it isn't inside a card or a popover.", code: `<Calendar className="rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface" />` },
    { text: "Days are 44 px wide and shrink when there is less room. Change the size with `--cell-size`.", code: `<Calendar className="[--cell-size:2.25rem]" />` },
    { text: "Use `ghost` for flat month buttons in a dense layout.", code: `<Calendar buttonVariant="ghost" />` },
    { text: "Always pass `defaultMonth` on statically generated pages. Otherwise the HTML has the month of the build, which may not match the current month in the browser." , code: `<Calendar mode="single" defaultMonth={new Date(2026, 11)} />` },
  ],
  keyboard: [
    ["Tab", "Moves to the month buttons, any dropdowns, and then one day: the picked one, or today."],
    ["Arrow keys", "Move by a day or by a week, and to the next month at the end."],
    ["Home, End", "Move to the first or last day of the week."],
    ["Page Up, Page Down", "Move to the same day in the month before or after. Hold Shift to move by a year."],
    ["Enter, Space", "Picks the day."],
  ],
  accessibility: [
    "The days are buttons in a real table. Each one is read with its weekday, month and year, and whether it is today or picked.",
    "Changing the month is announced.",
    "Pass an `aria-label` that says what the date is for when a page has more than one calendar.",
    "Without a locale, the screen reader text is in English. A locale from `react-day-picker/locale` brings its own.",
    "On a right to left page, wrap your app in Base UI's `DirectionProvider` or set `dir`, so the left and right arrow keys follow the page.",
    "The arrow keys skip disabled days. Explain nearby why they are disabled.",
  ],
  props: {
    Calendar: [
      ["mode", "One day, several days or a range. Without it, days can't be picked."],
      ["selected", "The picked date, dates or range."],
      ["onSelect", "Called with the new selection, or with `undefined` when it is cleared."],
      ["defaultMonth", "The month to open on. The default is the current one."],
      ["month", "The month on screen, if you control it with `onMonthChange`."],
      ["numberOfMonths", "How many months to show side by side."],
      ["disabled", "Days that can't be picked."],
      ["startMonth", "The first month that can be shown."],
      ["endMonth", "The last month that can be shown."],
      ["fixedWeeks", "Always shows six weeks, so the height never changes."],
      ["showWeekNumber", "Adds a column with the number of each week."],
      ["locale", "A locale from `react-day-picker/locale`."],
      ["timeZone", "The time zone the days are in, such as `Europe/Berlin`."],
    ],
  },
  shadcn: {
    page: "calendar",
    differences: [
      "`buttonVariant` is `secondary` by default, not `ghost`.",
      "Days are 44 px wide, not 28 px. Set `--cell-size` to change that.",
      "Today has a dot under the number, not a gray background, and it appears after hydration.",
      "Without a locale, days are read as \"December 25\" and not \"December 25th\", so voice control can match the number on screen.",
    ],
  },
  related: ["date-picker", "popover", "segmented-control"],
} satisfies ComponentMeta;
