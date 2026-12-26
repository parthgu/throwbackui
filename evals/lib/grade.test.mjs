import { describe, expect, test } from "vitest";
import { loadComponents, read } from "../../scripts/lib/components.mjs";
import { prompts } from "../prompts.mjs";
import { readEvents, readPaths } from "./agent.mjs";
import { colorInClass, colorIn, findColors } from "./colors.mjs";
import { grade, readTokens, readTypeErrors } from "./grade.mjs";
import { readCode } from "./source.mjs";

const library = await loadComponents();
const components = library.map(({ name }) => name);
const tokens = readTokens(read("packages/react/src/styles/tokens.css"));

const main = `import App from "./App";\nexport default App;`;
const app = (body, head = "") => `import { Button } from "@throwbackui/react/button";\n${head}\nexport default function App() {\n  return <main>${body}</main>;\n}`;
const check = (files, { before = {}, uses = [["button"]], allow, types = [] } = {}) =>
  grade({
    prompt: { uses, allow },
    before: new Map(Object.entries({ "src/main.tsx": main, ...before })),
    after: new Map(Object.entries({ "src/main.tsx": main, ...before, ...files })),
    types,
    components,
    tokens,
  });
const messages = (result) => result.failures.map(({ message }) => message);
const colors = (code) => {
  const files = new Map([["a.tsx", code]]);
  return findColors("a.tsx", code, readCode(files, components).get("a.tsx")).colors.map(({ value }) => value);
};

describe("colors in classes", () => {
  test.each([
    "bg-blue-500", "text-white", "bg-black/50", "hover:bg-gray-100", "dark:md:border-zinc-800/60", "!bg-red-500", "bg-red-500!",
    "border-t-slate-200", "from-sky-400", "data-[state=open]:bg-white", "[&>svg]:text-green-600", "group-hover/row:text-mauve-500",
    "bg-[#fff]", "text-[rgb(0,0,0)]", "bg-[white]", "shadow-[0_1px_2px_rgba(0,0,0,0.1)]", "[color:#123456]", "[--bar:tomato]",
    "bg-[linear-gradient(to_right,#fff,var(--tb-canvas))]", "bg-(--tb-soft,#eef)",
  ])("%s is hard-coded", (name) => expect(colorInClass(name)).toBeTruthy());

  test.each([
    "bg-tb-surface", "text-tb-ink-muted", "bg-transparent", "text-current", "border-inherit", "bg-(--tb-danger-soft)", "bg-[var(--tb-soft)]",
    "bg-background", "text-sm", "text-[15px]", "border-2", "w-[calc(100%-2rem)]", "grid-cols-[1fr_auto]", "shadow-(--tb-shadow-low)",
    "bg-[color-mix(in_oklab,var(--tb-ink)_10%,transparent)]", "bg-[rgb(from_var(--tb-ink)_r_g_b/0.1)]", "bg-[url(#grain)]",
    "[mask-image:linear-gradient(black,transparent)]", "ring-offset-2", "stroke-2", "white", "bg-tb-canvas/80", "row-[red]",
  ])("%s is not", (name) => expect(colorInClass(name)).toBeFalsy());
});

test("colors in CSS values", () => {
  expect(colorIn("1px solid oklch(0.5 0.1 200)")).toBe("oklch(0.5 0.1 200)");
  expect(colorIn("hsl(var(--primary))")).toBeUndefined();
  expect(colorIn("var(--white)", { names: true })).toBeUndefined();
  expect(colorIn("url(data:image/svg+xml,%23fff)")).toBeUndefined();
});

describe("colors in code", () => {
  test.each([
    [`<p style={{ color: "white" }} />`, ["white"]],
    [`<p style={{ background: on ? "#fff" : "transparent" }} />`, ["#fff"]],
    ["<p style={{ background: `linear-gradient(${angle}deg, #abc, var(--tb-canvas))` }} />", ["#abc"]],
    [`<Star color="gold" />`, ["gold"]],
    [`<Star fill="#ffcc00" />`, ["#ffcc00"]],
    [`<p className={cn("p-2", on && "bg-emerald-500")} />`, ["bg-emerald-500"]],
    [`<svg><path className="fill-red-500" /></svg>`, ["fill-red-500"]],
    [`<canvas ref={(c) => { c.getContext("2d").fillStyle = "red"; }} />`, ["red"]],
    [`<p ref={(p) => { p.style.background = "white"; }} />`, ["white"]],
  ])("%s", (jsx, found) => expect(colors(`export const A = () => ${jsx};`)).toEqual(found));

  test("in a list that the page takes its colors from", () => {
    expect(colors(`const kinds = [{ color: "#4a7" }, { color: "bg-blue-500" }];`)).toEqual(["#4a7", "bg-blue-500"]);
    expect(colors(`const kinds = [{ tone: "tomato" }]; const A = () => <p style={{ background: kinds[0].tone }} />;`)).toEqual(["tomato"]);
    expect(colors(`const parts = ["#3b82f6", "#10b981"];`)).toEqual(["#3b82f6", "#10b981"]);
    expect(colors(`const box: React.CSSProperties = { border: "1px solid gray" };`)).toEqual(["gray"]);
  });

  test.each([
    `// #fff and bg-white\n/* color: red */ export const A = 1;`,
    `export const A = () => <p>The white one, in red, costs #fff or rgb(0, 0, 0). bg-white</p>;`,
    `export const A = () => <a href="#facade" title="A black cat">Go</a>;`,
    `export const A = () => <Input placeholder="#3b82f6" />;`,
    `const orders = ["#1042", "#104233"]; const shirts = [{ name: "T-shirt", color: "White" }];`,
    `export const A = () => <p style={{ background: "var(--tb-canvas)", color: "currentColor", gridArea: "red" }} />;`,
    `export const A = () => <p style={{ width: \`\${part}%\` }} className="bg-tb-soft" />;`,
    `const picture = "data:image/svg+xml,%3Csvg fill='#fff'/%3E";`,
    `import "./white.css"; type Tone = "red" | "#ffffff";`,
  ])("leaves alone: %s", (code) => expect(colors(code)).toEqual([]));

  test("an SVG drawing is artwork", () => {
    const code = `const Logo = () => <svg><path fill="#4285f4" /><stop stopColor="red" /></svg>;`;
    const files = new Map([["a.tsx", code]]);
    const found = findColors("a.tsx", code, readCode(files, components).get("a.tsx"));
    expect(found.colors).toEqual([]);
    expect(found.artwork).toHaveLength(2);
  });
});

test("colors in CSS and HTML files", () => {
  const css = `/* #fff */\n.a { color: #fff; background: white; mask: linear-gradient(#000, transparent); }\n:root { --tb-soft: #eee; --brand: #f00; }\n.b { @apply p-2 bg-blue-500; content: "red"; }`;
  const found = findColors("a.css", css);
  expect(found.colors.map(({ line, value }) => `${line} ${value}`)).toEqual(["2 color: #fff", "2 background: white", "3 --brand: #f00", "4 bg-blue-500"]);
  expect(found.tokens).toHaveLength(1);
  const html = `<meta name="theme-color" content="#fff" />\n<body class="bg-white p-2"><style>p { color: red }</style>`;
  expect(findColors("index.html", html).colors.map(({ value }) => value)).toEqual(["bg-white", "color: red"]);
});

describe("components", () => {
  test("a page that uses them passes", () => {
    const result = check({ "src/App.tsx": app("<Button>Save</Button>") });
    expect(result.failures).toEqual([]);
    expect(result.pass).toBe(true);
    expect(result.signals.used).toEqual(["button"]);
  });

  test("changing nothing fails", () => expect(check({}, { uses: [] }).pass).toBe(false));

  test("one of the alternatives is enough", () => {
    const card = `import { Card } from "@throwbackui/react/card";`;
    expect(check({ "src/App.tsx": app("<Card />", card) }, { uses: [["tile", "card"]] }).pass).toBe(true);
    expect(messages(check({ "src/App.tsx": app("<Card />", card) }, { uses: [["dialog", "toast"]] }))).toEqual(["The page doesn't use dialog or toast"]);
  });

  test("an import that is never used doesn't count", () => {
    expect(messages(check({ "src/App.tsx": app("Hello") }))).toEqual(["The page doesn't use button"]);
  });

  test("a file that the page doesn't load doesn't count", () => {
    const files = { "src/App.tsx": app("<Page />", `import { Page } from "./page";`), "src/page.tsx": app("<Button />") };
    expect(check(files).pass).toBe(true);
    expect(messages(check({ ...files, "src/App.tsx": "export default () => null;" }))).toEqual(["The page doesn't use button"]);
  });

  test("copied source counts in a shadcn app, and is not held against the agent", () => {
    const button = library.find(({ name }) => name === "button").source;
    const before = { "src/components/ui/button.tsx": button };
    const page = `import { Button } from "@/components/ui/button";\nexport default () => <Button />;`;
    expect(check({ "src/App.tsx": page }, { before }).failures).toEqual([]);
    const changed = { "src/App.tsx": page, "src/components/ui/button.tsx": button.replace("tb-gel-red", "bg-red-500") };
    expect(messages(check(changed, { before }))).toEqual(["Hard-coded color: bg-red-500"]);
    // A file of the agent's own in that folder is not ours.
    expect(messages(check({ "src/App.tsx": page, "src/components/ui/button.tsx": "export const Button = () => <button />;" }))).toContain("<button> instead of Button");
  });

  test.each([
    ["<button>Save</button>", "<button> instead of Button"],
    ["<input />", "<input> instead of Input"],
    ['<input type="checkbox" />', '<input type="checkbox"> instead of Checkbox or Switch'],
    ["<select />", "<select> instead of Select"],
    ["<textarea />", "<textarea> instead of Textarea"],
    ["<dialog />", "<dialog> instead of Dialog"],
    ['<div role="dialog" />', '<div role="dialog"> instead of Dialog'],
    ['<div role="switch" />', '<div role="switch"> instead of Switch'],
    ['<b onClick={() => confirm("Sure?")} />', "confirm() instead of Dialog or Toast"],
    ['<b onClick={() => window.alert("Done")} />', "alert() instead of Dialog or Toast"],
  ])("%s is made by hand", (jsx, message) => expect(messages(check({ "src/App.tsx": app(`<Button />${jsx}`) }))).toEqual([message]));

  test.each([
    `<Button render={<button type="submit" />} />`,
    `<input type="hidden" name="id" />`,
    `<input type="file" className="sr-only" />`,
    `<a href="#top">Top</a>`,
    `<div role="status" />`,
    `<b onClick={() => stop.confirm("x")} />`,
  ])("%s is fine", (jsx) => expect(messages(check({ "src/App.tsx": app(`<Button />${jsx}`) }))).toEqual([]));

  test("a function of its own called confirm is fine", () => {
    expect(messages(check({ "src/App.tsx": app("<Button onClick={() => confirm(1)} />", "function confirm(id: number) {}") }))).toEqual([]);
  });

  test("a component inside a render prop is still checked", () => {
    const jsx = `<Button render={<a href="#x"><button /></a>} />`;
    expect(messages(check({ "src/App.tsx": app(jsx) }))).toEqual(["<button> instead of Button"]);
  });

  test("other libraries count as made by hand, and Base UI only where we have the part", () => {
    const head = (source) => `import { X } from "${source}";`;
    expect(check({ "src/App.tsx": app("<Button />", head("@radix-ui/react-dialog")) }).pass).toBe(false);
    expect(check({ "src/App.tsx": app("<Button />", head("@base-ui/react/menu")) }).pass).toBe(false);
    expect(check({ "src/App.tsx": app("<Button />", head("@base-ui/react/form")) }).pass).toBe(true);
    expect(check({ "src/App.tsx": app("<Button />", head("lucide-react")) }).pass).toBe(true);
  });

  test("a prompt can allow an element", () => {
    const files = { "src/App.tsx": app("<Button /><button />") };
    expect(check(files, { allow: ["button"] }).pass).toBe(true);
  });
});

test("what was there before doesn't count, even after a move", () => {
  const old = app(`<Button /><button className="bg-blue-500" />`);
  const before = { "src/App.tsx": old };
  expect(check({ "src/App.tsx": old.replace("<main>", "<main>New") }, { before }).pass).toBe(true);
  const moved = { "src/App.tsx": app("<Row />", `import { Row } from "./row";`), "src/row.tsx": old };
  expect(check(moved, { before }).pass).toBe(true);
  const twice = { "src/App.tsx": app(`<Button /><button className="bg-blue-500" /><button className="bg-blue-500" />`) };
  expect(messages(check(twice, { before }))).toEqual(["<button> instead of Button", "Hard-coded color: bg-blue-500"]);
});

test("type errors fail, and name the props that don't exist", () => {
  const types = readTypeErrors(
    `src/App.tsx(4,24): error TS2322: Type '{ children: string; tone: string; }' is not assignable to type 'IntrinsicAttributes'.\n  Property 'tone' does not exist on type 'IntrinsicAttributes'.\n`,
  );
  const result = check({ "src/App.tsx": app(`<Button tone="loud">Save</Button>`) }, { types });
  expect(result.failures).toMatchObject([{ check: "types", path: "src/App.tsx", line: 4 }]);
  expect(messages(result)).toEqual(["TS2322: Property 'tone' does not exist on type 'IntrinsicAttributes'."]);
  expect(result.signals.inventedProps).toEqual(["<Button tone>"]);
});

test("tokens that don't exist are listed", () => {
  const { signals } = check({ "src/App.tsx": app(`<Button className="bg-tb-surface text-tb-accent p-(--tb-space) rounded-(--tb-radius-tile)" />`) });
  expect(signals.unknownTokens).toEqual(["--tb-space", "text-tb-accent"]);
  const shadcn = check({ "src/App.tsx": app(`<Button className="bg-background text-muted-foreground border-2 bg-tb-surface" />`) });
  expect(shadcn.signals.shadcnColors).toEqual(["bg-background", "text-muted-foreground"]);
});

test("what the agent read", () => {
  expect(readPaths({ command: "cat docs/components/slider.md docs/handbook/dark-mode.md | head" })).toEqual({ docs: ["components/slider", "handbook/dark-mode"], source: [] });
  expect(readPaths({ url: "https://throwbackui.com/docs/components/card.md", prompt: "Props" }).docs).toEqual(["components/card"]);
  expect(readPaths({ command: "cat .claude/skills/throwbackui/references/components.md" }).docs).toEqual([]);
  expect(readPaths({ command: "cd src/components/ui; cat button.tsx card.tsx" }).source).toEqual(["button", "card"]);
  expect(readPaths({ file_path: "/app/node_modules/@throwbackui/react/dist/slider.d.ts" }).source).toEqual(["slider"]);

  const call = (id, name, input) => ({ type: "assistant", message: { content: [{ type: "tool_use", id, name, input }] } });
  const read = readEvents([
    call("1", "Skill", { skill: "throwbackui" }),
    call("2", "Bash", { command: "cat docs/components/card.md" }),
    call("3", "Write", { file_path: "src/App.tsx", content: "docs/components/tile.md" }),
    { type: "result", subtype: "success", duration_ms: 2000, num_turns: 3, total_cost_usd: 0.5, permission_denials: [{ tool_use_id: "2", tool_name: "Bash", tool_input: { command: "cat docs/components/card.md" } }] },
  ]);
  expect(read).toMatchObject({ readSkill: true, docs: [], refused: ["Bash cat docs/components/card.md"], cost: 0.5, seconds: 2 });
});

// The examples are what a good answer looks like, so the grader has to accept them.
test("the library's own examples have nothing made by hand and no hard-coded colors", () => {
  const files = Object.fromEntries(library.flatMap(({ name, examples }) => examples.map((one) => [`src/${name}-${one.name}.tsx`, one.code])));
  expect(check(files, { uses: [] }).failures).toEqual([]);
});

test("the prompts are complete, and don't name a component", () => {
  expect(new Set(prompts.map(({ name }) => name)).size).toBe(prompts.length);
  for (const { name, install, prompt, uses } of prompts) {
    expect(["npm", "shadcn"], name).toContain(install);
    expect(uses.flat().filter((one) => !components.includes(one)), name).toEqual([]);
    expect(prompt, name).not.toMatch(/throwback|token|component|hex/i);
  }
});
