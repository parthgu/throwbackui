import { defineConfig } from "tsdown";

const components = [
  "bubble",
  "button",
  "calendar",
  "date-picker",
  "input",
  "mobile-menu",
  "popover",
  "segmented-control",
  "tile",
];

export default defineConfig({
  // One import path per component: @throwbackui/react/button
  entry: Object.fromEntries(
    components.map((name) => [name, `src/components/${name}/${name}.tsx`]),
  ),
  format: ["esm"],
  platform: "neutral",
  dts: true,
  copy: [{ from: "src/styles/*.css", to: "dist/styles" }],
});
