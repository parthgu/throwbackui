// The apps the prompts run in: a new Vite app with every component installed, once from npm and
// once through shadcn, set up as the Quick Start says.
import { constants, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { cp } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { addFromNpm, addFromShadcn, newApp, run } from "../../scripts/lib/apps.mjs";
import { read } from "../../scripts/lib/components.mjs";

const main = `import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
`;
const page = `export default function App() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-medium">New app</h1>
    </main>
  );
}
`;

/**
 * Copies an app. On macOS the files share their space on disk until one changes. It must not block,
 * because other runs have to be stopped in time meanwhile.
 */
export const copyApp = (from, to) => cp(from, to, { recursive: true, verbatimSymlinks: true, mode: constants.COPYFILE_FICLONE });

export async function setUpApp(install, temp, names) {
  const folder = join(temp, install);
  const packed = join(temp, `${install}-files`);
  mkdirSync(packed, { recursive: true });
  await newApp(folder);
  rmSync(join(folder, "src/same.css"));
  writeFileSync(join(folder, "src/main.tsx"), main);
  writeFileSync(join(folder, "src/App.tsx"), page);
  const html = readFileSync(join(folder, "index.html"), "utf8")
    .replace("<title>Parity</title>", "<title>New app</title>")
    .replace("<body>", '<body class="bg-tb-canvas text-tb-ink tracking-(--tb-tracking) antialiased">');
  writeFileSync(join(folder, "index.html"), html);

  if (install === "npm") await addFromNpm(folder, packed);
  else await addFromShadcn(folder, packed, names);

  // The app looks like any other: no paths of this computer, and a script to check the types.
  const file = join(folder, "package.json");
  const pkg = JSON.parse(readFileSync(file, "utf8"));
  pkg.name = "new-app";
  pkg.scripts = { dev: "vite", typecheck: "tsc --noEmit", ...pkg.scripts };
  if (install === "npm") {
    pkg.dependencies["@throwbackui/react"] = `^${JSON.parse(read("packages/react/package.json")).version}`;
  }
  writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
  rmSync(join(folder, "package-lock.json"));
  await run("npm", ["run", "build"], folder);
  rmSync(join(folder, "dist"), { recursive: true });
  return folder;
}

export function writeFiles(folder, files) {
  for (const [path, text] of files instanceof Map ? files : Object.entries(files)) {
    mkdirSync(dirname(join(folder, path)), { recursive: true });
    writeFileSync(join(folder, path), text);
  }
}

/** The text files of an app, without installed packages, the build and the skill. */
export function readFiles(folder) {
  const skip = /(?:^|\/)(?:node_modules|dist|\.git|\.claude|\.vite)$/;
  const files = new Map();
  const visit = (at) => {
    for (const entry of readdirSync(at, { withFileTypes: true })) {
      const path = join(at, entry.name);
      const name = relative(folder, path);
      if (skip.test(name)) continue;
      if (entry.isDirectory()) visit(path);
      else if (/\.(?:[cm]?[jt]sx?|css|html|json|md|svg)$/.test(name)) files.set(name, readFileSync(path, "utf8"));
    }
  };
  visit(folder);
  return files;
}
