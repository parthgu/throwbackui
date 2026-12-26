// Turns the component source into a shadcn registry, so both installs share one source.
//
//   pnpm registry         writes registry.json, which GitHub installs read, and the list of
//                         adapted components in THIRD_PARTY_LICENSES.md
//   pnpm registry:check   fails if either of them is out of date
//   pnpm registry:build   writes the hosted files to apps/docs/public/r
//
// Set REGISTRY_URL and REGISTRY_OUT to build the hosted files for another address or folder.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import postcss from "postcss";
import { loadComponents, read, root } from "./lib/components.mjs";

const pkg = JSON.parse(read("packages/react/package.json"));
// React and Tailwind are already in any app that uses shadcn.
const { react: _react, "react-dom": _dom, tailwindcss: _tailwind, ...peers } = pkg.peerDependencies;
const dependencies = { ...peers, ...pkg.dependencies };

const components = await loadComponents();

/** Converts CSS to the nested object that shadcn's `css` field expects. */
function toObject(container) {
  const out = {};
  for (const node of container.nodes ?? []) {
    if (node.type === "comment") continue;
    if (node.type === "decl") {
      out[node.prop] = node.value.replace(/\s+/g, " ").trim() + (node.important ? " !important" : "");
      continue;
    }
    const key = node.type === "atrule" ? `@${node.name} ${node.params}`.trim() : node.selector;
    // The shadcn CLI loses one of the two, and the styles apply to every element or don't build.
    const pair = [container, node];
    if (pair.some(({ name }) => name === "media") && pair.some(({ type }) => type === "rule")) {
      throw new Error(`Write "${key}" without nesting it in or around a media query.`);
    }
    if (key in out) throw new Error(`Write "${key}" once, not twice.`);
    out[key] = toObject(node);
  }
  return out;
}

function registry(address) {
  const { ":root": light, ".dark": dark, "@theme inline": theme, ...rest } = toObject(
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
        description: "The theme variables and material classes that every component uses.",
        // The CLI fails on an "@theme inline" block in css, so that part goes in cssVars. The
        // values stay in css, because cssVars would add a theme color for every one of them.
        cssVars: { theme: themeVars },
        css: {
          ":root": light,
          ".dark": dark,
          ...toObject(postcss.parse(read("packages/react/src/styles/materials.css"))),
        },
      },
      {
        name: "use-form-reset",
        type: "registry:hook",
        title: "useFormReset",
        description: "Resets a control to its default value when its form is reset. Installed with the form controls.",
        files: [{ path: "packages/react/src/hooks/use-form-reset.ts", type: "registry:hook" }],
      },
      {
        name: "use-early-text",
        type: "registry:hook",
        title: "useEarlyText",
        description: "Keeps text that was typed before the page was ready. Installed with the controls that keep their own text, such as Number Field and Combobox.",
        files: [{ path: "packages/react/src/hooks/use-early-text.ts", type: "registry:hook" }],
      },
      {
        name: "use-dialog-viewport",
        type: "registry:hook",
        title: "useDialogViewport",
        description: "Keeps a dialog above the on-screen keyboard and picks what gets focus first. Installed with Dialog and Drawer.",
        files: [{ path: "packages/react/src/hooks/use-dialog-viewport.ts", type: "registry:hook" }],
      },
      ...components.map(({ name, title, description, path, source }) => {
        // The shadcn CLI drops comments above the first import, and this one has to survive.
        if (/^\/\/ Adapted from[^]*^import /m.test(source)) {
          throw new Error(`Move the licence note in ${path} below the imports.`);
        }
        // Both kinds of dependency come from the imports, so they can't be forgotten.
        const packages = Object.entries(dependencies).filter(([pkg]) =>
          new RegExp(`from "${pkg}["/]`).test(source),
        );
        const uses = [...source.matchAll(/from "@\/registry\/throwbackui\/(?:ui|hooks)\/([\w-]+)"/g)].map(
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

// The components that carry shadcn's notice, by name, so the list can't miss one.
const licenses = "packages/react/THIRD_PARTY_LICENSES.md";
const adapted = components
  .filter(({ source }) => source.includes("// Adapted from shadcn/ui (MIT"))
  .map(({ title }) => title)
  .sort();
const credited = read(licenses).replace(
  /^.*(?= are adapted from \[shadcn\/ui\])/m,
  new Intl.ListFormat("en-GB").format(adapted),
);
if (!credited.includes(`${adapted.at(-1)} are adapted from [shadcn/ui]`)) {
  throw new Error(`${licenses} has lost its line about shadcn/ui.`);
}

// The README links to every component, under the picture of its group.
const readme = "README.md";
const listed = read(readme)
  .replace(/(<!-- components: (.+?) -->)[^]*?( *<!-- \/components -->)/g, (_, open, names, close) => {
    const links = components
      .filter(({ group }) => names.split(", ").includes(group))
      .map(({ name, title }) => `      <a href="https://throwbackui.com/docs/components/${name}">${title.replaceAll(" ", "&nbsp;")}</a>`);
    return `${open}\n${links.join("&nbsp;·\n")}\n${close}`;
  })
  .replace(/(<!-- count -->)\d+/, `$1${components.length}`);
const unlisted = components.filter(({ name }) => !listed.includes(`/docs/components/${name}"`));
if (unlisted.length) throw new Error(`${readme} has no place for the group of ${unlisted.map(({ title }) => title)}.`);

if (mode === "--check") {
  const old = [
    ["registry.json", github],
    [licenses, credited],
    [readme, listed],
  ].filter(([path, content]) => read(path) !== content);
  if (old.length) {
    console.error(`${old.map(([path]) => path).join(" and ")} out of date. Run \`pnpm registry\`.`);
    process.exit(1);
  }
} else if (mode === "--build") {
  const base = (process.env.REGISTRY_URL ?? "https://throwbackui.com/r").replace(/\/$/, "");
  const temp = mkdtempSync(join(tmpdir(), "throwbackui-registry-"));
  try {
    const file = join(temp, "registry.json");
    writeFileSync(file, format(registry((name) => `${base}/${name}.json`)));
    execFileSync("pnpm", ["exec", "shadcn", "build", file, "--output", process.env.REGISTRY_OUT ?? "apps/docs/public/r"], {
      cwd: root,
      stdio: "inherit",
    });
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
} else {
  writeFileSync(join(root, "registry.json"), github);
  writeFileSync(join(root, licenses), credited);
  writeFileSync(join(root, readme), listed);
}
