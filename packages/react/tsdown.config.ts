import { existsSync, readdirSync } from "node:fs";
import { defineConfig } from "tsdown";

const source = (name: string) => `src/components/${name}/${name}.tsx`;

export default defineConfig({
  // One import path per component: @throwbackui/react/button
  entry: Object.fromEntries(
    readdirSync("src/components")
      .filter((name) => existsSync(source(name)))
      .map((name) => [name, source(name)]),
  ),
  format: ["esm"],
  platform: "neutral",
  dts: true,
  copy: [{ from: "src/styles/*.css", to: "dist/styles" }],
});
