// Decides whether a run passes. It is plain code: the same files always get the same answer.
//
//   types       `tsc` has no errors
//   components  the page uses the components the prompt asks for, and nothing is made by hand or
//               taken from another library when Throwback UI has it
//   colors      no color is written out in what the agent added
//
// What was in a file before the run is not held against the agent.
import { findColors } from "./colors.mjs";
import { attribute, elementName, isPlain, lineAt, readCode, reachable, walk } from "./source.mjs";

const inputs = { checkbox: "Checkbox or Switch", radio: "Radio Group", range: "Slider", date: "Date Picker", hidden: undefined };
const elements = { button: "Button", select: "Select", textarea: "Textarea", dialog: "Dialog", details: "Accordion", progress: "Progress", table: "Table" };
const roles = {
  button: "Button",
  checkbox: "Checkbox",
  switch: "Switch",
  slider: "Slider",
  radiogroup: "Radio Group",
  dialog: "Dialog",
  alertdialog: "Dialog",
  tablist: "Tabs",
  menu: "Dropdown Menu",
  listbox: "Select",
  combobox: "Select",
  tooltip: "Tooltip",
  progressbar: "Progress",
};
const otherLibraries =
  /^(?:@radix-ui\/|radix-ui$|@headlessui\/|@mui\/|@chakra-ui\/|@mantine\/|@heroui\/|@nextui-org\/|@ariakit\/|@ark-ui\/|react-aria-components|react-aria|antd$|sonner$|vaul$|cmdk$|react-day-picker$|react-datepicker|react-hot-toast)/;
// Base UI is fine for parts the library doesn't have, such as Form and Meter.
const baseParts = {
  "alert-dialog": "dialog",
  menu: "dropdown-menu",
  radio: "radio-group",
  toggle: "toggle-group",
  "checkbox-group": "checkbox",
};

/** Everything made by hand in one file, with what the library has for it. */
function findHandmade(path, { text, program, imports }, components) {
  const found = [];
  const add = (node, what, instead) => found.push({ path, line: lineAt(text, node.start), value: what, instead });

  // Names the file gives to something of its own, such as `const [confirm, setConfirm] = …`.
  const declared = new Set(imports.map(({ local }) => local));
  walk(program, (node, ancestors) => {
    if (node.type !== "Identifier") return;
    const parent = ancestors.at(-1);
    const binds =
      (parent.type === "VariableDeclarator" && parent.id === node) ||
      (/Function/.test(parent.type) && (parent.id === node || parent.params?.includes(node))) ||
      parent.type === "ArrayPattern" ||
      (parent.type === "Property" && ancestors.at(-2)?.type === "ObjectPattern");
    if (binds) declared.add(node.name);
  });

  walk(program, (node, ancestors) => {
    if (node.type === "JSXOpeningElement" && isPlain(node.name)) {
      // `render={<button />}` hands the element to a component, which styles it.
      const parents = ancestors.slice(0, -1);
      const given = parents.findLastIndex(({ type }) => type === "JSXAttribute" || type === "JSXElement");
      if (parents[given]?.type === "JSXAttribute" && parents[given].name.name === "render") return;
      const name = elementName(node.name);
      if (name === "input") {
        const type = attribute(node, "type");
        const instead = type in inputs ? inputs[type] : "Input";
        // A file input that is opened by a button has to be a plain one.
        const hidden = attribute(node, "hidden") || /(?:^|\s)(?:hidden|sr-only)(?:\s|$)/.test(attribute(node, "className") ?? "");
        if (instead && !(type === "file" && hidden)) add(node, typeof type === "string" ? `<input type="${type}">` : "<input>", instead);
      } else if (elements[name]) add(node, `<${name}>`, elements[name]);
      else {
        const role = attribute(node, "role");
        if (roles[role]) add(node, `<${name} role="${role}">`, roles[role]);
      }
    }
    if (node.type === "CallExpression") {
      const onWindow = node.callee.type === "MemberExpression" && node.callee.object.name === "window";
      const callee = onWindow ? node.callee.property : node.callee;
      if (/^(?:alert|confirm|prompt)$/.test(callee.name) && (onWindow || !declared.has(callee.name))) add(node, `${callee.name}()`, "Dialog or Toast");
    }
  });

  for (const { source, node } of new Map(imports.map((one) => [one.node, one])).values()) {
    const part = source.match(/^@base-ui\/react\/([\w-]+)$/)?.[1];
    const ours = baseParts[part] ?? part;
    if (otherLibraries.test(source)) add(node, `import from "${source}"`, "Throwback UI's own component");
    else if (part && components.includes(ours) && part !== "button") add(node, `import from "${source}"`, ours);
  }
  return found;
}

/** Leaves out what was there before the run, even if it moved to another file. */
function onlyNew(after, before) {
  const left = Map.groupBy(before, ({ value }) => value);
  const counts = new Map(Array.from(left, ([value, list]) => [value, list.length]));
  const known = new Set(before.map(({ path, value }) => `${path} ${value}`));
  // Those that stayed in their file are the old ones.
  const old = after.toSorted((a, b) => known.has(`${b.path} ${b.value}`) - known.has(`${a.path} ${a.value}`)).filter(({ value }) => {
    const count = counts.get(value) ?? 0;
    counts.set(value, count - 1);
    return count > 0;
  });
  return after.filter((one) => !old.includes(one));
}

/** The line of a type error that says what is wrong. The first one of a long error only names the types. */
function shorten(message) {
  const lines = message.split("\n").map((line) => line.trim());
  const line = lines.find((one) => /^Property '.*' (?:does not exist|is missing)/.test(one)) ?? lines[0];
  return line.length > 200 ? `${line.slice(0, 200)}…` : line;
}

/** Reads what `tsc --pretty false` prints. */
export function readTypeErrors(output) {
  const errors = [];
  for (const line of output.split("\n")) {
    const start = line.match(/^(.+?)\((\d+),(\d+)\): error (TS\d+): (.*)$/);
    if (start) errors.push({ path: start[1], line: Number(start[2]), column: Number(start[3]), code: start[4], message: start[5] });
    else if (line.startsWith("error TS")) errors.push({ message: line });
    else if (errors.length && /^\s+\S/.test(line)) errors.at(-1).message += `\n${line}`;
  }
  return errors;
}

/** The type errors on a library component: props and values it doesn't have. */
function findInventedProps(types, code) {
  return types.flatMap(({ path, line, column, message }) => {
    const file = code.get(path);
    if (!file) return [];
    const offset = file.text.split("\n").slice(0, line - 1).join("\n").length + (line > 1 ? 1 : 0) + column - 1;
    let element;
    walk(file.program, (node) => {
      if (node.type === "JSXOpeningElement" && node.start <= offset && offset < node.end) element = node;
    });
    const name = element && elementName(element.name);
    const from = file.imports.find(({ local }) => local === name?.split(".")[0]);
    if (!from?.component) return [];
    const prop =
      message.match(/Property '([\w-]+)' does not exist on type/)?.[1] ??
      element.attributes.find((one) => one.type === "JSXAttribute" && one.start <= offset && offset < one.end)?.name.name;
    return prop ? [{ path, line, value: `<${name} ${prop}>` }] : [];
  });
}

/** Classes and variables that look like our tokens but don't exist. */
function findUnknownTokens(files, tokens) {
  const text = [...files.values()].join("\n");
  const declared = new Set(Array.from(text.matchAll(/(--tb-[\w-]+)["']?\]?\s*:/g), ([, name]) => name));
  const found = new Set();
  for (const [, name] of text.matchAll(/(--tb-[a-z][\w-]*)/g)) if (!tokens.variables.has(name) && !declared.has(name)) found.add(name);
  for (const [name] of text.matchAll(/(?<![\w-])(?:bg|text|border(?:-[xytrblse])?|divide|outline|ring|fill|stroke|from|via|to|decoration|accent|caret|shadow)-tb-[a-z][a-z-]*/g)) {
    if (!tokens.colors.has(name.replace(/^.*?(?=tb-)/, ""))) found.add(name);
  }
  return [...found];
}

/** Classes of shadcn's own theme. They have no effect in an npm app, and other colors than ours in a shadcn app. */
function findShadcnColors(files) {
  const names = "background|foreground|card|popover|primary|secondary|muted|accent|destructive|border|input|ring";
  const pattern = new RegExp(`(?<![\\w-])(?:bg|text|border|divide|ring|outline|fill|stroke)-(?:${names})(?:-foreground)?(?![\\w-])`, "g");
  return [...new Set([...files.values()].flatMap((text) => text.match(pattern) ?? []))];
}

/** The names in tokens.css: `--tb-` variables and the colors Tailwind makes classes from. */
export function readTokens(css) {
  return {
    variables: new Set(css.match(/--tb-[\w-]+/g)),
    colors: new Set(Array.from(css.matchAll(/--color-(tb-[\w-]+)\s*:/g), ([, name]) => name)),
  };
}

/**
 * `before` and `after` map each path in the app to its text. `types` is a list of type errors, as
 * readTypeErrors returns it. `components` is a list of every component's name.
 */
export function grade({ prompt, before, after, types, components, tokens }) {
  const changed = [...after.keys()].filter((path) => after.get(path) !== before.get(path));
  const gone = [...before.keys()].filter((path) => !after.has(path));
  const isOurs = (path) => /^src\/components\/ui\/[\w-]+\.tsx$/.test(path) && before.has(path);

  const code = readCode(after, components);
  const oldCode = readCode(before, components, (path) => !changed.includes(path) && !gone.includes(path));
  const pick = (paths, files, parsed, find) =>
    paths.filter((path) => files.has(path)).flatMap((path) => find(path, files.get(path), parsed.get(path)));
  const compare = (find) =>
    onlyNew(pick(changed, after, code, find), pick([...changed, ...gone], before, oldCode, find));

  const handmade = compare((path, _, file) => (file ? findHandmade(path, file, components) : [])).filter(({ value }) => {
    const element = value.match(/^<(\w+)/)?.[1];
    return !prompt.allow?.includes(element);
  });
  const colors = compare((path, text, file) => findColors(path, text, file).colors);
  const artwork = compare((path, text, file) => findColors(path, text, file).artwork);
  const newTokens = compare((path, text, file) => findColors(path, text, file).tokens);

  const shown = reachable(code);
  const used = new Set();
  for (const [path, file] of code) {
    if (!shown.has(path) || isOurs(path)) continue;
    for (const one of file.imports) if (one.component && one.used) used.add(one.component);
  }
  const missing = prompt.uses.filter((options) => !options.some((name) => used.has(name)));

  const failures = [
    ...(changed.length || gone.length ? [] : [{ check: "components", message: "Nothing was changed" }]),
    ...types.map(({ path, line, code: number, message }) => ({
      check: "types",
      path,
      line,
      message: `${number ? `${number}: ` : ""}${shorten(message)}`,
    })),
    ...missing.map((options) => ({ check: "components", message: `The page doesn't use ${options.join(" or ")}` })),
    ...handmade.map(({ path, line, value, instead }) => ({
      check: "components",
      path,
      line,
      message: `${value} instead of ${instead}`,
    })),
    ...colors.map(({ path, line, value }) => ({ check: "colors", path, line, message: `Hard-coded color: ${value}` })),
  ];

  const own = new Map(changed.filter((path) => after.has(path) && !isOurs(path)).map((path) => [path, after.get(path)]));
  const written = [...own.values()].join("\n");
  return {
    pass: failures.length === 0,
    failures,
    signals: {
      changed,
      used: [...used].sort(),
      inventedProps: findInventedProps(types, code).map(({ value }) => value),
      unknownTokens: findUnknownTokens(own, tokens),
      shadcnColors: findShadcnColors(new Map([...own].filter(([path]) => /\.[jt]sx?$/.test(path)))),
      changedTokens: newTokens.map(({ value }) => value),
      changedOurSource: changed.filter(isOurs),
      svgColors: artwork.length,
      silencedTypes: written.match(/@ts-(?:ignore|expect-error|nocheck)|\bas any\b/g)?.length ?? 0,
    },
  };
}
