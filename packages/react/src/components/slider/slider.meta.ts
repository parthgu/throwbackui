import type { ComponentMeta } from "../../meta";

export default {
  title: "Slider",
  group: "Controls",
  description: "Picks a number or a range by dragging.",
  use: [
    "When an approximate value is fine and the user can see or hear the result, such as volume, zoom or brightness.",
    "To filter by a range, such as a lowest and highest price. Pass two values.",
    "Show the value next to the label when the exact number matters.",
  ],
  avoid: [
    "To enter an exact number, such as a quantity or an amount of money, use Input with `type=\"number\"`.",
    "To pick one of a few named steps, use Segmented Control.",
    "To turn something on or off, use Switch.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "value", title: "With a value", description: "`aria-labelledby` points at the label above it, and `format` makes screen readers announce a percentage." },
    { name: "range", title: "Range", description: "Each number in the array gets its own thumb. Name them in the same order with `thumbLabels`." },
    { name: "vertical", title: "Vertical", description: "It fills the height of its container, with a minimum of 160 px." },
    { name: "form", title: "In a form", description: "The Field label is also the accessible name of the thumb." },
    { name: "disabled", title: "Disabled" },
  ],
  customize: [
    { text: "It is as wide as its container. Set a width to make it shorter.", code: `<Slider aria-label="Volume" className="w-48" />` },
    { text: "For right-to-left layouts, set `dir` and wrap your app in Base UI's `DirectionProvider`. The slider then runs in the other direction.", code: `<DirectionProvider direction="rtl">\n  <App />\n</DirectionProvider>` },
    { text: "Make the track thicker through its `data-slot`.", code: `<Slider aria-label="Volume" className="**:data-[slot=slider-track]:h-3" />` },
  ],
  keyboard: [
    ["Right, Up", "Increases the value by one `step`."],
    ["Left, Down", "Decreases the value by one `step`."],
    ["Page Up, Page Down", "Moves by `largeStep`, which is 10 unless you change it. Shift with an arrow key does the same."],
    ["Home, End", "Goes to the lowest or the highest value. In a range, it stops at the other thumb."],
    ["Tab", "Moves to the next thumb."],
  ],
  accessibility: [
    "Every thumb needs an accessible name. For a single thumb, pass `aria-label`, point `aria-labelledby` at the text next to it, or put it in a Field with a label. A plain `<label htmlFor>` doesn't work.",
    "For a range, name the whole slider the same way and also pass `thumbLabels`, such as `[\"Lowest price\", \"Highest price\"]`. Without them, both thumbs have the same name.",
    "In development, a thumb without an accessible name logs an error in the browser console.",
    "Pass `format` for money, percentages and units, so screen readers say \"$80\" instead of \"80\".",
    "Each thumb is 24 px wide, with a 40 px clickable area. Clicking anywhere on the track moves the nearest thumb there.",
  ],
  props: {
    Slider: [
      ["value", "The controlled value. An array renders one thumb for each number."],
      ["defaultValue", "The initial value, when uncontrolled."],
      ["onValueChange", "Called with the new value on every change."],
      ["onValueCommitted", "Called when the user releases the thumb, or after a key press. Use it to save."],
      "min",
      "max",
      ["step", "The size of one step. The default is 1."],
      ["largeStep", "The size of a step with Page Up, Page Down, or Shift with an arrow key. The default is 10."],
      "thumbLabels",
      ["aria-label", "Names the thumb, or the group when there are several."],
      ["orientation", "`horizontal` or `vertical`."],
      ["format", "How screen readers announce the value, as options for `Intl.NumberFormat`."],
      ["minStepsBetweenValues", "The minimum number of steps between the thumbs of a range."],
      ["disabled", "Disables the slider."],
      "name",
    ],
  },
  shadcn: {
    page: "slider",
    differences: [
      "`aria-label` names the thumb. In shadcn/ui it only names the group around it, so the thumb has no accessible name.",
      "Adds `thumbLabels` to name the thumbs of a range.",
      "A single number, or no value, renders one thumb. In shadcn/ui it renders two.",
    ],
  },
  baseUi: "slider",
  related: ["input", "segmented-control", "switch", "field"],
} satisfies ComponentMeta;
