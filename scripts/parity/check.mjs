// Installs every component into two new apps, from npm and through shadcn, and fails if any
// example looks different, doesn't type check or doesn't build. Run `pnpm build` first.
//
//   pnpm parity              everything
//   pnpm parity button tabs  only these
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { addFromNpm, addFromShadcn, newApp, run, serve } from "../lib/apps.mjs";
import { loadComponents, root } from "../lib/components.mjs";

const { chromium } = createRequire(join(root, "apps/docs/package.json"))("@playwright/test");
const only = process.argv.slice(2);
const components = (await loadComponents()).filter(({ name }) => !only.length || only.includes(name));
const report = join(root, "parity-report");
const temp = mkdtempSync(join(tmpdir(), "throwbackui-parity-"));
const stop = [];

/** Makes an app with every example in it. `from` says where the components are. */
async function app(name, install, from) {
  const folder = join(temp, name);
  await newApp(folder);
  await install(folder);
  for (const { name: component, examples } of components) {
    mkdirSync(join(folder, "src/examples", component), { recursive: true });
    for (const example of examples) {
      const code = example.code.replaceAll("@throwbackui/react/", from);
      writeFileSync(join(folder, "src/examples", component, `${example.name}.tsx`), code);
    }
  }
  await run("npm", ["run", "build"], folder);
  const { address, close } = await serve(join(folder, "dist"));
  stop.push(close);
  return address;
}

const npmApp = () => app("npm", (folder) => addFromNpm(folder, temp), "@throwbackui/react/");

function shadcnApp() {
  // Examples use other components as well.
  const code = components.flatMap(({ examples }) => examples.map((example) => example.code)).join("\n");
  const used = Array.from(code.matchAll(/"@throwbackui\/react\/([\w-]+)"/g), ([, name]) => name);
  const names = new Set([...components.map(({ name }) => name), ...used]);
  return app("shadcn", (folder) => addFromShadcn(folder, temp, names), "@/components/ui/");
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

/** Whether a picture of one app is the same as a picture of the other. */
async function anySame(page, npm, shadcn, state) {
  for (const one of npm) for (const two of shadcn) if (await same(page, one[state], two[state])) return true;
  return false;
}

const rounds = 6;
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
        const npm = [];
        const shadcn = [];
        let left = [];
        // Linux paints a few edges in one of two ways, at random. So when two pictures differ, more
        // are taken, and it only counts if no picture of one app is the same as one of the other. The
        // apps swap pages every round.
        for (let round = 1; round <= rounds; round++) {
          const [one, two] = await Promise.all(
            apps.map((address, at) => shots(pages[(at + round) % pages.length], address, key)),
          );
          npm.push(one);
          shadcn.push(two);
          if (round === 1) left = [...new Set([...Object.keys(one), ...Object.keys(two)])];
          const differ = [];
          for (const state of left) if (!(await anySame(pages[0], npm, shadcn, state))) differ.push(state);
          left = differ;
          if (!left.length) {
            if (round > 1) console.log(`${key} looked the same in round ${round}.`);
            break;
          }
        }
        for (const state of left) {
          different.push(`${key} (${state})`);
          mkdirSync(report, { recursive: true });
          const file = `${key.replace("/", "-")}-${state}`;
          if (npm[0][state]) writeFileSync(join(report, `${file}-npm.png`), npm[0][state]);
          if (shadcn[0][state]) writeFileSync(join(report, `${file}-shadcn.png`), shadcn[0][state]);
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
