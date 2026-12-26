import type { ComponentMeta } from "../../meta";

export default {
  title: "Switch",
  group: "Controls",
  description: "Turns one thing on or off. The groove fills with glossy blue when it is on.",
  use: [
    "A setting changes right away, without a Save button: notifications, sync or a grid on a canvas.",
    "The choice is between on and off, and the label still makes sense when it is off.",
    "Use the small size in side panels, table rows and other crowded places.",
  ],
  avoid: [
    "To agree to terms, or to pick several items from a list, use Checkbox.",
    "To choose between two named options, such as monthly and yearly, use Segmented Control.",
    "To start an action, use Button.",
  ],
  examples: [
    { name: "basic", title: "Basic" },
    { name: "settings", title: "List of settings", description: "The label and the switch are at opposite ends, connected with `htmlFor` and `id`." },
    { name: "sizes", title: "Sizes" },
    { name: "form", title: "In a form", description: "The Field gives it a name, a label and a description. An off switch sends nothing, unless you set `uncheckedValue`." },
    { name: "disabled", title: "Disabled" },
  ],
  customize: [
    { text: "Change the blue of everything that is switched on with the gel tokens.", code: `:root {\n  --tb-gel-top: #e8f7e9;\n  --tb-gel-mid: #b4e3b8;\n  --tb-gel-low: #84cc8b;\n  --tb-gel-end: #b5ebb0;\n  --tb-gel-edge: #1d5a26;\n}` },
    { text: "Or only on one switch.", code: `<Switch className="[--tb-gel-low:#84cc8b] [--tb-gel-mid:#b4e3b8] [--tb-gel-edge:#1d5a26]" />` },
  ],
  keyboard: [["Space, Enter", "Turns it on or off."]],
  accessibility: [
    "Screen readers announce it as a switch that is on or off.",
    "It has no name until you give it one. Put it inside a `<label>`, connect one with `htmlFor` and `id`, use a Field, or add an `aria-label`.",
    "Keep the label the same in both states. The switch already says whether it is on.",
    "The position of the thumb shows the state, so it doesn't depend on seeing blue. High contrast mode keeps both.",
    "The area you can press is at least 40 px high at both sizes, so leave some space between rows.",
  ],
  props: {
    Switch: ["checked", "defaultChecked", "onCheckedChange", "disabled", "readOnly", "required", "name", ["value", "The value sent with the form when it is on. The default is `on`."], ["uncheckedValue", "The value sent with the form when it is off. By default nothing is sent."]],
  },
  shadcn: { page: "switch", differences: ["Both sizes are larger: 28 and 20 px high, where shadcn has 18 and 14."] },
  baseUi: "switch",
  related: ["checkbox", "segmented-control", "field"],
} satisfies ComponentMeta;
