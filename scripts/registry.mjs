// Turns the component source into a shadcn registry, so both installs share one source.
//
//   pnpm registry         writes registry.json, which GitHub installs read
//   pnpm registry:check   fails if registry.json is out of date
//   pnpm registry:build   writes the hosted files to apps/docs/public/r
//
// Set REGISTRY_URL to build the hosted files for another address, such as a local one.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (path) => readFileSync(join(root, path), "utf8");
const pkg = JSON.parse(read("packages/react/package.json"));
// React and Tailwind are already in any app that uses shadcn.
const { react: _react, "react-dom": _dom, tailwindcss: _tailwind, ...peers } = pkg.peerDependencies;
const dependencies = { ...peers, ...pkg.dependencies };

const components = [
  { name: "button", title: "Button", description: "Starts an action. The default variant is the one glossy blue button for the main action on a screen." },
  { name: "input", title: "Input", description: "A flat, white text field with a clear edge." },
  { name: "segmented-control", title: "Segmented Control", description: "Picks one of a few options with a sliding white thumb." },
  { name: "tile", title: "Tile", description: "A large glass link or button in three sizes: pill, default and tall." },
  { name: "mobile-menu", title: "Mobile Menu", description: "A full screen phone menu made of tiles." },
  { name: "bubble", title: "Bubble", description: "A chat message. Blue for the sender, glass for the reply." },
  { name: "calendar", title: "Calendar", description: "A month of days for picking one date, several or a range." },
  { name: "popover", title: "Popover", description: "A flat panel that opens next to a button." },
  { name: "date-picker", title: "Date Picker", description: "A button that opens a calendar, for one date or a range." },
];

/** Converts CSS to the nested object that shadcn's `css` field expects. */
function toObject(container) {
  const out = {};
  for (const node of container.nodes ?? []) {
    if (node.type === "comment") continue;
    if (node.type === "decl") {
      out[node.prop] = node.value.replace(/\s+/g, " ").trim();
      continue;
    }
    const key = node.type === "atrule" ? `@${node.name} ${node.params}`.trim() : node.selector;
    if (key in out) throw new Error(`Write "${key}" once, not twice.`);
    out[key] = toObject(node);
  }
  return out;
}

function registry(address) {
  const { ":root": light, "@theme inline": theme, ...rest } = toObject(
    postcss.parse(read("packages/react/src/styles/tokens.css")),
  );
  if (Object.keys(rest).length) throw new Error(`tokens.css has more than variables: ${Object.keys(rest)}`);
  // cssVars takes names without the leading dashes.
  const themeVars = Object.fromEntries(
    Object.entries(theme).map(([name, value]) => [name.replace(/^--/, ""), value]),
  );

  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "throwbackui",
    homepage: "https://throwbackui.com",
    items: [
      {
        name: "theme",
        type: "registry:theme",
        title: "Throwback UI theme",
        description: "The colors, corners and shadows, plus the glass and gel materials. Every component needs it.",
        // The CLI fails on an "@theme inline" block in css, so that part goes in cssVars. The
        // values stay in css, because cssVars would add a theme color for every one of them.
        cssVars: { theme: themeVars },
        css: {
          ":root": light,
          ...toObject(postcss.parse(read("packages/react/src/styles/materials.css"))),
        },
      },
      ...components.map(({ name, title, description }) => {
        const path = `packages/react/src/components/${name}/${name}.tsx`;
        const source = read(path);
        // The shadcn CLI drops comments above the first import, and this one has to survive.
        if (/^\/\/ Adapted from[^]*^import /m.test(source)) {
          throw new Error(`Move the licence note in ${path} below the imports.`);
        }
        // Both kinds of dependency come from the imports, so they can't be forgotten.
        const packages = Object.entries(dependencies).filter(([pkg]) =>
          new RegExp(`from "${pkg}["/]`).test(source),
        );
        const uses = [...source.matchAll(/from "@\/registry\/throwbackui\/ui\/([\w-]+)"/g)].map(
          ([, used]) => used,
        );
        return {
          name,
          type: "registry:ui",
          title,
          description,
          dependencies: packages.map(([pkg, range]) => `${pkg}@${range}`),
          registryDependencies: ["theme", ...uses].map(address),
          files: [{ path, type: "registry:ui" }],
        };
      }),
    ],
  };
}

const format = (value) => `${JSON.stringify(value, null, 2)}\n`;
const github = format(registry((name) => `parthgu/throwbackui/${name}`));
const mode = process.argv[2];

if (mode === "--check") {
  if (read("registry.json") !== github) {
    console.error("registry.json is out of date. Run `pnpm registry`.");
    process.exit(1);
  }
} else if (mode === "--build") {
  const base = (process.env.REGISTRY_URL ?? "https://throwbackui.com/r").replace(/\/$/, "");
  const temp = mkdtempSync(join(tmpdir(), "throwbackui-registry-"));
  try {
    const file = join(temp, "registry.json");
    writeFileSync(file, format(registry((name) => `${base}/${name}.json`)));
    execFileSync("pnpm", ["exec", "shadcn", "build", file, "--output", "apps/docs/public/r"], {
      cwd: root,
      stdio: "inherit",
    });
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
} else {
  writeFileSync(join(root, "registry.json"), github);
}
