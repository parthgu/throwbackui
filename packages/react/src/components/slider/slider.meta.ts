import type { ComponentMeta } from "../../meta";

export default {
  title: "Slider",
  group: "Controls",
  description: "Picks a number, or a range, by dragging a silver handle along a groove.",
  use: [
    "The person feels their way to the right amount, and sees or hears the result: volume, zoom or brightness.",
    "Use two values to filter by a range, such as the lowest and the highest price.",
    "Show the value next to the label when the exact number matters.",
  ],
  avoid: [
    "To enter an exact number, such as a quantity or an amount of money, use Input with `type=\"number\"`.",
    "To pick one of a few named steps, use Segmented Control.",
    "To turn something on or off, use Switch.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "value", title: "With a value", description: "`aria-labelledby` names the handle after the text above it, and `format` makes a screen reader say the value as a percentage." },
    { name: "range", title: "Range", description: "One handle for each number in the array. `thumbLabels` names them, in the same order." },
    { name: "vertical", title: "Vertical", description: "It fills the height of its container, and is never shorter than 160 px." },
    { name: "form", title: "In a form", description: "The label of the Field also names the handle." },
    { name: "disabled", title: "Disabled" },
  ],
  customize: [
    { text: "It is as wide as its container. Set a width to make it shorter.", code: `<Slider aria-label="Volume" className="w-48" />` },
    { text: "On a page that reads from right to left, put your app in Base UI's `DirectionProvider` as well as setting `dir`. The slider then runs the other way.", code: `<DirectionProvider direction="rtl">\n  <App />\n</DirectionProvider>` },
    { text: "Make the groove thicker through its `data-slot`.", code: `<Slider aria-label="Volume" className="**:data-[slot=slider-track]:h-3" />` },
  ],
  keyboard: [
    ["Right, Up", "Adds one `step`."],
    ["Left, Down", "Takes away one `step`."],
    ["Page Up, Page Down", "Moves by `largeStep`, which is 10 unless you change it. Shift with an arrow key does the same."],
    ["Home, End", "Goes to the lowest or the highest value. In a range, it stops at the other handle."],
    ["Tab", "Goes to the next handle."],
  ],
  accessibility: [
    "Every handle needs a name. For one handle, pass `aria-label`, point `aria-labelledby` at the text next to it, or put it in a Field with a label. A plain `<label htmlFor>` doesn't reach it.",
    "For a range, name the whole slider the same way and also pass `thumbLabels`, such as `[\"Lowest price\", \"Highest price\"]`. Without them, both handles have the same name.",
    "While you develop, a handle with no name is reported as an error in the browser console.",
    "Pass `format` for money, percentages and units, so a screen reader says \"$80\" and not \"80\".",
    "Each handle is 24 px wide, with a 40 px area to press. Pressing anywhere on the groove moves the nearest handle there.",
  ],
  props: {
    Slider: [
      ["value", "The value, when you control it. An array gives one handle for each number."],
      ["defaultValue", "The value it starts with."],
      ["onValueChange", "Called on every move, with the new value."],
      ["onValueCommitted", "Called once the person lets go, or after a key press. Use it to save."],
      "min",
      "max",
      ["step", "The size of one step. The default is 1."],
      ["largeStep", "The size of a step with Page Up, Page Down, or Shift with an arrow key. The default is 10."],
      "thumbLabels",
      ["aria-label", "Names the handle, or the group when there are several."],
      ["orientation", "`horizontal` or `vertical`."],
      ["format", "How the value is read out, as options for `Intl.NumberFormat`."],
      ["minStepsBetweenValues", "How many steps apart the handles of a range stay."],
      ["disabled", "Turns the slider off."],
      "name",
    ],
  },
  shadcn: {
    page: "slider",
    differences: [
      "`aria-label` names the handle. In shadcn/ui it only names the group around it, which leaves the handle without a name.",
      "Adds `thumbLabels`, for the names of the handles in a range.",
      "A plain number, or no value at all, gives one handle. In shadcn/ui it gives two.",
    ],
  },
  baseUi: "slider",
  related: ["input", "segmented-control", "switch", "field"],
} satisfies ComponentMeta;
