import type { ComponentMeta } from "../../meta";

export default {
  title: "Calendar",
  group: "Pickers",
  description: "A month of days for picking one date, several or a range.",
  use: [
    "The month itself helps with the choice, such as when weekdays, free days or the length of a stay matter.",
    "The calendar stays on the page, next to a list of time slots or a booking summary.",
    "People pick several separate days, which Date Picker can't do.",
  ],
  avoid: [
    "For a date in a form, use Date Picker. It takes one line, and people can type.",
    "For a date people know by heart, such as a date of birth, use Date Picker so they can type it.",
    "For a choice between a few set periods, such as this week or this month, use Segmented Control.",
  ],
  examples: [
    { name: "basic", title: "One day", description: "A dot marks today. Picking the chosen day again clears it, unless you add `required`." },
    { name: "range", title: "A range over two months", description: "The first press picks the start and the second one the end. On a phone the months stack." },
    { name: "multiple", title: "Several days", description: "The other days turn off once five are picked. With `max` instead, one more press starts over with only that day." },
    { name: "dropdowns", title: "Month and year dropdowns", description: "For dates far from today. `startMonth` and `endMonth` set the years in the list." },
    { name: "disabled", title: "Days turned off", description: "`disabled` takes weekdays, single dates, ranges, everything before or after a date, or a function." },
    { name: "language", title: "Another language", description: "A locale brings the names, the first day of the week and the words for screen readers. `dir` and `numerals` are separate." },
  ],
  customize: [
    { text: "The calendar has no frame of its own. Give it one with classes when it isn't inside a card or a popover.", code: `<Calendar className="rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface" />` },
    { text: "Days are 44 px wide and shrink when there is less room. Change the size with `--cell-size`.", code: `<Calendar className="[--cell-size:2.25rem]" />` },
    { text: "Use `ghost` for flat month buttons on a crowded page.", code: `<Calendar buttonVariant="ghost" />` },
    { text: "Always pass `defaultMonth` on a page that is built ahead of time. Without it, the page is built with the month of the build, and the browser may show another." , code: `<Calendar mode="single" defaultMonth={new Date(2026, 11)} />` },
  ],
  keyboard: [
    ["Tab", "Moves to the month buttons, any dropdowns, and then one day: the picked one, or today."],
    ["Arrow keys", "Move by a day or by a week, and on to the next month at the edge."],
    ["Home, End", "Move to the first or last day of the week."],
    ["Page Up, Page Down", "Move to the same day in the month before or after. Hold Shift to move by a year."],
    ["Enter, Space", "Picks the day."],
  ],
  accessibility: [
    "The days are buttons in a real table. Each one is read with its weekday, month and year, and whether it is today or picked.",
    "Changing the month is announced.",
    "Pass an `aria-label` that says what the date is for when a page has more than one calendar.",
    "Without a locale, the words for screen readers are in English. A locale from `react-day-picker/locale` brings its own.",
    "Days that are turned off are skipped by the arrow keys. Say why they are off in text nearby, because fading them doesn't.",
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
      ["startMonth", "The first month people can go to."],
      ["endMonth", "The last month people can go to."],
      ["fixedWeeks", "Always shows six weeks, so the height never changes."],
      ["showWeekNumber", "Adds a column with the number of each week."],
      ["locale", "The language, from `react-day-picker/locale`."],
      ["timeZone", "The time zone the days are in, such as `Europe/Berlin`."],
    ],
  },
  shadcn: {
    page: "calendar",
    differences: [
      "`buttonVariant` is `secondary` by default, not `ghost`.",
      "Days are 44 px wide, not 28 px. Set `--cell-size` to change that.",
      "Today has a dot under the number, not a gray background, and the dot appears once the page runs in the browser.",
      "Without a locale, days are read as \"December 25\" and not \"December 25th\", so voice control can match the number on screen.",
    ],
  },
  related: ["date-picker", "popover", "segmented-control"],
} satisfies ComponentMeta;
