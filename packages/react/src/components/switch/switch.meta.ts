import type { ComponentMeta } from "../../meta";

export default {
  title: "Switch",
  group: "Controls",
  description: "Turns a setting on or off.",
  use: [
    "For settings that apply right away, without a Save button, such as notifications or sync.",
    "For a choice between on and off. Write a label that makes sense in both states.",
    "Use the small size in dense layouts, such as side panels and table rows.",
  ],
  avoid: [
    "To agree to terms, or to pick several items from a list, use Checkbox.",
    "To choose between two named options, such as monthly and yearly, use Segmented Control.",
    "To start an action, use Button.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "settings", title: "List of settings", description: "The label and the switch sit at opposite ends of the row, linked with `htmlFor` and `id`." },
    { name: "sizes", title: "Sizes" },
    { name: "form", title: "In a form", description: "The Field provides the name, label and description. When it is off, nothing is submitted unless you set `uncheckedValue`." },
    { name: "disabled", title: "Disabled" },
  ],
  customize: [
    { text: "Change the color of every active control with the gel tokens.", code: `:root {\n  --tb-gel-top: #e8f7e9;\n  --tb-gel-mid: #b4e3b8;\n  --tb-gel-low: #84cc8b;\n  --tb-gel-end: #b5ebb0;\n  --tb-gel-edge: #1d5a26;\n}` },
    { text: "Or change a single switch.", code: `<Switch className="[--tb-gel-low:#84cc8b] [--tb-gel-mid:#b4e3b8] [--tb-gel-edge:#1d5a26]" />` },
  ],
  keyboard: [["Space, Enter", "Turns it on or off."]],
  accessibility: [
    "Screen readers announce it as a switch that is on or off.",
    "Give it an accessible name. Put it inside a `<label>`, connect one with `htmlFor` and `id`, use a Field, or add an `aria-label`.",
    "Keep the label the same in both states. The switch already says whether it is on.",
    "The position of the thumb shows the state, so it doesn't rely on color. This also works in high contrast mode.",
    "The clickable area is at least 40 px high at both sizes, so leave some space between rows.",
  ],
  props: {
    Switch: ["checked", "defaultChecked", "onCheckedChange", "disabled", "readOnly", "required", "name", ["value", "The submitted value when it is on. The default is `on`."], ["uncheckedValue", "The submitted value when it is off. By default nothing is submitted."]],
  },
  shadcn: { page: "switch", differences: ["Both sizes are larger: 28 and 20 px high, where shadcn has 18 and 14."] },
  baseUi: "switch",
  related: ["checkbox", "segmented-control", "field"],
} satisfies ComponentMeta;
