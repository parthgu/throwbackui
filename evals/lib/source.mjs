// Reads the code of an app: its syntax trees, what it imports, and which files the page uses.
import { posix } from "node:path";
import { parseSync } from "oxc-parser";

const isCode = (path) => /\.[cm]?[jt]sx?$/.test(path) && !path.endsWith(".d.ts");

export function parse(path, text) {
  const { program, errors } = parseSync(path, text);
  return { program, errors };
}

/** Calls `visit(node, ancestors)` for every node. The last ancestor is the parent. */
export function walk(node, visit, ancestors = []) {
  if (!node || typeof node.type !== "string") return;
  visit(node, ancestors);
  const next = [...ancestors, node];
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) for (const item of value) walk(item, visit, next);
    else if (value && typeof value === "object") walk(value, visit, next);
  }
}

export const lineAt = (text, offset) => text.slice(0, offset).split("\n").length;

/** The name of a JSX element, such as `button`, `Dialog` or `Dialog.Root`. */
export function elementName(name) {
  if (name.type === "JSXMemberExpression") return `${elementName(name.object)}.${name.property.name}`;
  return name.name?.name ?? name.name;
}

/** Whether a JSX element is a plain HTML or SVG element. */
export const isPlain = (name) => name.type === "JSXIdentifier" && /^[a-z]/.test(name.name);

/** The value of an attribute if it is written out, `true` if it has none, or undefined. */
export function attribute(element, name) {
  const found = element.attributes.find((one) => one.type === "JSXAttribute" && one.name.name === name);
  if (!found) return undefined;
  if (!found.value) return true;
  const value = found.value.type === "JSXExpressionContainer" ? found.value.expression : found.value;
  return value.type === "Literal" ? value.value : null;
}

/** The path of an imported file of the app, or undefined for a package. */
function resolve(from, source, files) {
  const base = source.startsWith("@/")
    ? `src/${source.slice(2)}`
    : source.startsWith(".")
      ? posix.join(posix.dirname(from), source)
      : undefined;
  if (!base) return undefined;
  return [base, ...["ts", "tsx", "js", "jsx"].flatMap((type) => [`${base}.${type}`, `${base}/index.${type}`])].find(
    (path) => files.has(path) && isCode(path),
  );
}

/** The library component an import points at, such as `button`, in either install. */
export function componentOf(from, source, files, components) {
  const npm = source.match(/^@throwbackui\/react\/([\w-]+)$/)?.[1];
  const copied = resolve(from, source, files)?.match(/^src\/components\/ui\/([\w-]+)\.tsx$/)?.[1];
  const name = npm ?? copied;
  return components.includes(name) ? name : undefined;
}

/**
 * Reads every code file. `files` maps a path to its text. `skip` says which ones to leave out,
 * such as the library's own source in a shadcn app.
 */
export function readCode(files, components, skip = () => false) {
  const out = new Map();
  for (const [path, text] of files) {
    if (!isCode(path) || skip(path)) continue;
    const { program, errors } = parse(path, text);
    const imports = [];
    const names = new Set();
    const loads = [];
    walk(program, (node, ancestors) => {
      if (node.type === "ImportDeclaration" || node.type === "ExportNamedDeclaration" || node.type === "ExportAllDeclaration") {
        if (!node.source) return;
        loads.push(resolve(path, node.source.value, files));
        if (node.type !== "ImportDeclaration" || node.importKind === "type") return;
        for (const one of node.specifiers) {
          if (one.importKind === "type") continue;
          imports.push({ local: one.local.name, source: node.source.value, node });
        }
      }
      if (node.type === "ImportExpression" && node.source.type === "Literal") {
        loads.push(resolve(path, node.source.value, files));
      }
      const importing = ancestors.some(({ type }) => type === "ImportDeclaration");
      if (!importing && (node.type === "Identifier" || node.type === "JSXIdentifier")) names.add(node.name);
    });
    out.set(path, {
      text,
      program,
      errors,
      loads: loads.filter(Boolean),
      imports: imports.map((one) => ({
        ...one,
        component: componentOf(path, one.source, files, components),
        used: names.has(one.local),
      })),
    });
  }
  return out;
}

/** The files the page loads, starting at the entry. */
export function reachable(code, entry = "src/main.tsx") {
  const seen = new Set();
  const queue = [entry];
  for (let path = queue.pop(); path; path = queue.pop()) {
    if (seen.has(path) || !code.has(path)) continue;
    seen.add(path);
    queue.push(...code.get(path).loads);
  }
  return seen;
}
