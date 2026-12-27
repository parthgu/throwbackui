import { existsSync, readdirSync } from "node:fs";
import { defineConfig } from "tsdown";

const source = (name: string) => `src/components/${name}/${name}.tsx`;

export default defineConfig({
  entry: {
    // One import path per component: @throwbackui/react/button
    ...Object.fromEntries(
      readdirSync("src/components")
        .filter((name) => existsSync(source(name)))
        .map((name) => [name, source(name)]),
    ),
    // What several components share. The package doesn't export this folder.
    "internal/*": ["src/hooks/*.ts", "!src/hooks/*.test.ts"],
  },
  format: ["esm"],
  platform: "neutral",
  outputOptions: { chunkFileNames: "internal/[name].js" },
  dts: true,
  copy: [{ from: "src/styles/*.css", to: "dist/styles" }],
});
