// Renders the pictures in the READMEs from the home page, so they always show the real components.
// Run `pnpm build` first.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { root } from "./lib/components.mjs";

const docs = join(root, "apps/docs");
const { chromium } = createRequire(join(docs, "package.json"))("@playwright/test");
const out = join(root, "docs/images");
const port = process.env.PORT ?? "3377";
const url = `http://localhost:${port}/`;

const still = { omitBackground: true, animations: "disabled" };

/** The six panels under "Components" on the home page, in order. */
const panels = ["buttons", "forms", "pickers", "menus", "navigation", "layout"];

const server = spawn("node", [join(docs, "node_modules/next/dist/bin/next"), "start", "--port", port], {
  cwd: docs,
  stdio: ["ignore", "ignore", "inherit"],
});
const browser = await chromium.launch();

try {
  await started();
  mkdirSync(out, { recursive: true });
  const [light, dark] = await Promise.all(["light", "dark"].map(render));
  await save("themes", await split(light, dark));
} finally {
  await browser.close();
  server.kill();
}

async function started() {
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw new Error(`The site didn't start. Run \`pnpm build\`, or set PORT if ${port} is taken.`);
    if (await fetch(url).then((response) => response.ok, () => false)) return;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error("The site took too long to start.");
}

async function open(theme, width) {
  const page = await browser.newPage({
    viewport: { width, height: 1000 },
    deviceScaleFactor: 2,
    colorScheme: theme,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(5000);
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // Without a background, the pictures sit on whatever color GitHub uses.
  await page.addStyleTag({ content: "html, body { background: none !important }" });
  return page;
}

async function render(theme) {
  const page = await open(theme, 1240);

  // The logo, without the bar behind it. The header is in the way of the other pictures.
  const logo = page.locator(".site-bar > a > *").first();
  await logo.evaluate((el) => {
    document.body.append(el);
    el.style.cssText = "position: fixed; top: 0; left: 0; z-index: 99; padding: 1px; zoom: 2";
    document.querySelector(".site-fade").remove();
    document.querySelector("#content").style.visibility = "hidden";
  });
  await save(`logo-${theme}`, await page.locator("body > :last-child").screenshot(still));
  await page.evaluate(() => {
    document.body.lastElementChild.remove();
    document.querySelector("#content").style.visibility = "";
  });

  // The buttons, each with room for its shadow.
  for (const [name, label] of [["get-started", "Get started"], ["view-components", "View components"]]) {
    const button = page.locator("#content section").first().getByText(label, { exact: true });
    await button.evaluate((el) => {
      for (const other of el.parentElement.children) other.style.visibility = other === el ? "" : "hidden";
    });
    const { x, y, width, height } = await button.boundingBox();
    const clip = { x: x - 5, y: y - 6, width: width + 10, height: height + 16 };
    await save(`${name}-${theme}`, await page.screenshot({ clip, ...still }));
  }

  // The headline and the board, without the text and the buttons between them.
  const hero = page.locator("#content section").first();
  await hero.evaluate((section) => {
    section.style.padding = "8px 0 0";
    for (const el of section.querySelectorAll(":scope > p, :scope > div:not(.site-light)")) el.remove();
    section.querySelector(".site-light").style.marginTop = "56px";
  });
  await save(`hero-${theme}`, await hero.screenshot(still));

  // The pricing screen, for the picture with both themes.
  const screens = page.locator(".site-light").nth(1);
  await screens.getByText("Pricing", { exact: true }).first().click();
  await screens.getByText("Choose Team").waitFor();
  await screens.evaluate((el) => {
    for (const child of el.querySelectorAll(":scope > h2, :scope > p, [aria-label='Example screen']")) child.remove();
    el.style.cssText = "max-width: 68rem; padding: 40px 24px 44px";
    el.firstElementChild.style.margin = "0 auto";
  });
  const pricing = await screens.screenshot(still);
  await page.close();

  const narrow = await open(theme, 1000);
  await narrow.locator(".site-fade").evaluate((el) => el.remove());
  const shown = narrow.locator("#content .tb-dots.h-84");
  if ((await shown.count()) !== panels.length) throw new Error("The home page has a different number of panels now.");
  for (const [i, name] of panels.entries()) {
    const panel = shown.nth(i);
    await panel.evaluate((el) => {
      el.style.boxShadow = "inset 0 0 0 1px var(--tb-line)";
      // The card around the panel would show in the corners.
      el.parentElement.style.background = "none";
      el.parentElement.style.borderColor = "transparent";
    });
    await save(`${name}-${theme}`, await panel.screenshot(still));
  }
  await narrow.close();
  return pricing;
}

function source(png) {
  return `data:image/png;base64,${png.toString("base64")}`;
}

/** Draws the light picture on the left and the dark one on the right. */
async function split(light, dark) {
  const page = await browser.newPage();
  const data = await page.evaluate(async (sources) => {
    const [left, right] = await Promise.all(
      sources.map(async (src) => {
        const image = Object.assign(new Image(), { src });
        await image.decode();
        return image;
      }),
    );
    const { width, height } = left;
    const canvas = Object.assign(document.createElement("canvas"), { width, height });
    const draw = canvas.getContext("2d");
    draw.drawImage(left, 0, 0);
    draw.beginPath();
    for (const [x, y] of [[width * 0.54, 0], [width, 0], [width, height], [width * 0.46, height]]) draw.lineTo(x, y);
    draw.clip();
    draw.clearRect(0, 0, width, height);
    draw.drawImage(right, 0, 0);
    return canvas.toDataURL("image/png").split(",")[1];
  }, [source(light), source(dark)]);
  await page.close();
  return Buffer.from(data, "base64");
}

/** Saves a PNG as WebP, which is about a tenth of the size. */
async function save(name, png) {
  const page = await browser.newPage();
  const data = await page.evaluate(async (src) => {
    const image = Object.assign(new Image(), { src });
    await image.decode();
    const canvas = Object.assign(document.createElement("canvas"), { width: image.width, height: image.height });
    canvas.getContext("2d").drawImage(image, 0, 0);
    return canvas.toDataURL("image/webp", 0.92).split(",")[1];
  }, source(png));
  await page.close();
  writeFileSync(join(out, `${name}.webp`), Buffer.from(data, "base64"));
  console.log(`docs/images/${name}.webp`);
}
