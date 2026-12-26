// Installs every component into two new apps, from npm and through shadcn, and fails if any
// example looks different, doesn't type check or doesn't build. Run `pnpm build` first.
//
//   pnpm parity              everything
//   pnpm parity button tabs  only these
import { execFile } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { loadComponents, root } from "../lib/components.mjs";

const { chromium } = createRequire(join(root, "apps/docs/package.json"))("@playwright/test");
const only = process.argv.slice(2);
const components = (await loadComponents()).filter(({ name }) => !only.length || only.includes(name));
const report = join(root, "parity-report");
const temp = mkdtempSync(join(tmpdir(), "throwbackui-parity-"));
const stop = [];

const execute = promisify(execFile);
async function run(command, args, cwd, env) {
  try {
    return (await execute(command, args, { cwd, env: { ...process.env, ...env }, maxBuffer: 1e8 })).stdout;
  } catch (error) {
    throw new Error(`${command} ${args.join(" ")}\n${error.stdout}\n${error.stderr}`);
  }
}

function serve(folder) {
  const types = { html: "text/html", js: "text/javascript", css: "text/css", json: "application/json" };
  const server = createServer((request, response) => {
    const path = new URL(request.url, "http://localhost").pathname;
    const file = join(folder, path === "/" ? "index.html" : path);
    if (!existsSync(file)) return response.writeHead(404).end();
    response.writeHead(200, { "content-type": types[file.split(".").pop()] ?? "application/octet-stream" });
    response.end(readFileSync(file));
  });
  stop.push(() => server.close());
  return new Promise((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve(`http://127.0.0.1:${server.address().port}`)),
  );
}

/** Makes an app with every example in it. `from` says where the components are. */
async function app(name, install, from) {
  const folder = join(temp, name);
  cpSync(join(root, "scripts/parity/app"), folder, { recursive: true });
  await run("npm", ["install", "--no-audit", "--no-fund"], folder);
  await install(folder);
  for (const { name: component, examples } of components) {
    mkdirSync(join(folder, "src/examples", component), { recursive: true });
    for (const example of examples) {
      const code = example.code.replaceAll("@throwbackui/react/", from);
      writeFileSync(join(folder, "src/examples", component, `${example.name}.tsx`), code);
    }
  }
  await run("npm", ["run", "build"], folder);
  return serve(join(folder, "dist"));
}

async function npmApp() {
  await run("pnpm", ["pack", "--pack-destination", temp], join(root, "packages/react"));
  const tarball = readdirSync(temp).find((file) => file.endsWith(".tgz"));
  return app("npm", async (folder) => {
    await run("npm", ["install", "--no-audit", "--no-fund", join(temp, tarball)], folder);
    writeFileSync(
      join(folder, "src/index.css"),
      '@import "tailwindcss";\n@import "@throwbackui/react/styles.css";\n',
    );
  }, "@throwbackui/react/");
}

async function shadcnApp() {
  const files = join(temp, "registry");
  mkdirSync(files);
  const address = await serve(files);
  await run("node", ["scripts/registry.mjs", "--build"], root, { REGISTRY_URL: address, REGISTRY_OUT: files });
  const shadcn = (folder, ...args) => run("pnpm", ["exec", "shadcn", ...args, "--yes", "--cwd", folder], root);
  return app("shadcn", async (folder) => {
    await shadcn(folder, "init", "--defaults");
    // Examples use other components as well.
    const code = components.flatMap(({ examples }) => examples.map((example) => example.code)).join("\n");
    const used = Array.from(code.matchAll(/"@throwbackui\/react\/([\w-]+)"/g), ([, name]) => name);
    const names = new Set([...components.map(({ name }) => name), ...used]);
    await shadcn(folder, "add", "--overwrite", ...Array.from(names, (name) => `${address}/${name}.json`));
  }, "@/components/ui/");
}

/** The example at rest, in the dark theme, and with whatever its first button opens. */
async function shots(page, address, key) {
  await page.goto(`${address}/?${key}`);
  await page.locator("main > *").first().waitFor();
  await page.waitForLoadState("networkidle");
  const settle = () => page.evaluate(() => new Promise((done) => setTimeout(done, 100)));
  await settle();
  const out = { closed: await page.screenshot({ animations: "disabled" }) };
  // shadcn gives the page its own dark background, so both apps get the one from the tokens.
  const canvas = "background: var(--tb-canvas) !important; color: var(--tb-ink) !important";
  const styles = await page.addStyleTag({ content: `.dark, .dark body { ${canvas} }` });
  await page.evaluate(() => document.documentElement.classList.add("dark"));
  await settle();
  out.dark = await page.screenshot({ animations: "disabled" });
  await page.evaluate(() => document.documentElement.classList.remove("dark"));
  await styles.evaluate((element) => element.remove());
  await settle();
  const trigger = page.locator("main [aria-haspopup]:not([disabled], [aria-disabled=true])").first();
  if (await trigger.count()) {
    await trigger.click();
    await settle();
    out.open = await page.screenshot({ animations: "disabled" });
  }
  return out;
}

/** Browsers don't paint every shadow exactly the same twice. A step of 3 out of 255 can't be seen. */
async function same(page, one, two) {
  if (!one || !two) return false;
  if (one.equals(two)) return true;
  const steps = await page.evaluate(async (pictures) => {
    const [a, b] = await Promise.all(
      pictures.map(async (picture) => {
        const image = await createImageBitmap(await (await fetch(`data:image/png;base64,${picture}`)).blob());
        const canvas = new OffscreenCanvas(image.width, image.height).getContext("2d");
        canvas.drawImage(image, 0, 0);
        return canvas.getImageData(0, 0, image.width, image.height).data;
      }),
    );
    if (a.length !== b.length) return 255;
    return a.reduce((most, value, at) => Math.max(most, Math.abs(value - b[at])), 0);
  }, [one.toString("base64"), two.toString("base64")]);
  return steps <= 3;
}

const different = [];
try {
  const apps = await Promise.all([npmApp(), shadcnApp()]);
  console.log("Both apps type check and build. Comparing them now.");

  rmSync(report, { recursive: true, force: true });
  const browser = await chromium.launch();
  stop.push(() => browser.close());
  const queue = components.flatMap(({ name, examples }) => examples.map((example) => `${name}/${example.name}`));
  const total = queue.length;
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      const pages = await Promise.all(
        apps.map(async () => {
          const page = await browser.newPage({ viewport: { width: 760, height: 900 }, reducedMotion: "reduce" });
          await page.clock.setFixedTime(new Date(2026, 11, 16, 12));
          return page;
        }),
      );
      for (let key = queue.shift(); key; key = queue.shift()) {
        const [npm, shadcn] = await Promise.all(pages.map((page, at) => shots(page, apps[at], key)));
        for (const state of new Set([...Object.keys(npm), ...Object.keys(shadcn)])) {
          if (await same(pages[0], npm[state], shadcn[state])) continue;
          different.push(`${key} (${state})`);
          mkdirSync(report, { recursive: true });
          const file = `${key.replace("/", "-")}-${state}`;
          if (npm[state]) writeFileSync(join(report, `${file}-npm.png`), npm[state]);
          if (shadcn[state]) writeFileSync(join(report, `${file}-shadcn.png`), shadcn[state]);
        }
      }
    }),
  );
  if (different.length) {
    console.error(`These look different. Both pictures are in parity-report/:\n${different.sort().join("\n")}`);
    process.exitCode = 1;
  } else console.log(`All ${total} examples look the same from npm and from shadcn.`);
} finally {
  for (const end of stop) await end();
  if (process.env.KEEP) console.log(temp);
  else rmSync(temp, { recursive: true, force: true });
}
