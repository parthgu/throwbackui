// Reads each part's props from the TypeScript types, so the tables can't go out of date.
//
// A part's table has our own props, any inherited prop that has a default of ours, and the
// inherited props its meta file asks for. Everything else is one line saying where it comes from.
import { join } from "node:path";
import { API } from "typescript/sync";
import { SyntaxKind } from "typescript/ast";
import { root } from "./components.mjs";

const ours = "/packages/react/src/components/";
// TypeFormatFlags.NoTruncation, and InTypeAlias, which writes out what a named type stands for.
const [noTruncation, spelledOut] = [1, 1 | (1 << 23)];

export function readProps(components) {
  const api = new API({ cwd: root });
  try {
    const config = join(root, "packages/react/tsconfig.json");
    const snapshot = api.createSnapshot({ openProjects: [config] });
    const project = snapshot.getConfiguredProject(config);
    return Object.fromEntries(
      components.map((component) => [component.name, partsOf(component, project)]),
    );
  } finally {
    api.close();
  }
}

function partsOf(component, { program, checker }) {
  const file = program.getSourceFile(join(root, component.path));
  const text = component.source;
  const exported = text.match(/^export \{([^}]*)\};?$/m)?.[1] ?? "";
  const names = exported
    .split(",")
    .map((name) => name.trim())
    .filter((name) => /^[A-Z]/.test(name));

  // A default that is a function of the file itself says nothing to a reader.
  const privates = new Set(
    [...text.matchAll(/^function (\w+)/gm)].map(([, name]) => name).filter((name) => !exported.includes(name)),
  );

  for (const part of Object.keys(component.props ?? {})) {
    if (!names.includes(part)) throw new Error(`${component.name} has no part called ${part}.`);
  }

  return names.flatMap((name) => {
    const node = file.statements.find(
      (statement) =>
        statement.kind === SyntaxKind.FunctionDeclaration && statement.name?.text === name,
    );
    if (!node) return [];
    const param = node.parameters[0];
    const slice = (n) => text.slice(n.pos, n.end).trim();
    const description = checker.getSymbolAtLocation(node.name).getDocumentationComment(checker);
    if (!param) return [{ name, description, inherits: [], props: [] }];

    const type = checker.getTypeAtLocation(param);
    const defaults = Object.fromEntries(
      (param.name.elements ?? [])
        .filter((element) => element.initializer)
        .map((element) => [
          (element.propertyName ?? element.name).text,
          slice(element.initializer),
        ]),
    );
    const notes = new Map((component.props?.[name] ?? []).map((prop) => [prop].flat()));
    const wanted = [...notes.keys()];
    // A prop that only some modes have, like `selected` in Calendar, isn't on the whole union.
    const members = type.isUnionType() ? type.getTypes() : [];
    const shared = checker.getPropertiesOfType(type);
    const known = new Set(shared.map((symbol) => symbol.name));
    const partial = members
      .flatMap((member) => [...checker.getPropertiesOfType(member)])
      .filter(({ name }) => !known.has(name));
    const partialTypes = Map.groupBy(partial, (symbol) => symbol.name);
    const firsts = [...partialTypes.values()].map(([symbol]) => symbol);
    const props = [...shared, ...firsts].flatMap((symbol) => {
      const own = symbol.declarations.some(({ path }) => path.includes(`${ours}${component.name}/`));
      const listed = wanted.includes(symbol.name);
      // className and children work the same everywhere, so they are only listed on request.
      if (!listed && ["className", "children", "ref"].includes(symbol.name)) return [];
      if (!own && !listed && !(symbol.name in defaults)) return [];
      const optional = partialTypes.has(symbol.name) || Boolean(symbol.flags & 16777216); // SymbolFlags.Optional
      const types = (partialTypes.get(symbol.name) ?? [symbol]).map((one) => {
        const full = checker.getTypeOfSymbol(one);
        const type = optional ? checker.getNonNullableType(full) : full;
        // Nobody can look up a name like ToolState, so show the words it allows.
        const words = type.isUnionType() && type.getTypes().every((member) => member.isStringLiteralType());
        return tidy(checker.typeToString(words ? type : full, node, words ? spelledOut : noTruncation), optional);
      });
      return [
        {
          name: symbol.name,
          type: [...new Set(types)].filter((text) => text !== "undefined").join(" | "),
          default: privates.has(defaults[symbol.name]) ? undefined : defaults[symbol.name],
          required: !optional,
          description: notes.get(symbol.name) ?? firstParagraph(symbol.getDocumentationComment(checker)),
        },
      ];
    });
    const silent = props.filter(({ description }) => !description).map((prop) => prop.name);
    if (silent.length) throw new Error(`${name} has no description for ${silent}.`);
    const missing = wanted.filter((prop) => !props.some((found) => found.name === prop));
    if (missing.length) throw new Error(`${name} has no prop called ${missing}.`);

    const at = (prop) => (wanted.includes(prop.name) ? wanted.indexOf(prop.name) : -1);
    props.sort((a, b) => at(a) - at(b));
    return [{ name, description, inherits: inheritedFrom(typeText(param, node, text)), props }];
  });
}

/** The written type of the props, with any local type names replaced by what they stand for. */
function typeText(param, node, source) {
  let text = source.slice(param.type?.pos ?? param.pos, param.type?.end ?? param.end);
  for (const [, name, value] of source.matchAll(/^type (\w+)(?:<[^=]*>)? =([^;]*(?:;[^;]*)*?);\n\n/gm)) {
    if (new RegExp(`\\b${name}\\b`).test(text)) text += value;
  }
  return text;
}

function inheritedFrom(text) {
  const found = new Set();
  for (const [, part] of text.matchAll(/\b([A-Z]\w*(?:\.\w+)?)\.Props\b/g)) {
    found.add(`Base UI ${part.replace(/Primitive\b/, "")}`);
  }
  for (const [, tag] of text.matchAll(/ComponentProps<"(\w+)">/g)) found.add(`<${tag}>`);
  for (const [, part] of text.matchAll(/ComponentProps<typeof (\w+)>/g)) found.add(part);
  return [...found];
}

const firstParagraph = (text) =>
  text
    .split(/\n\s*\n|\n- /)[0]
    .replace(/\s*\n\s*/g, " ")
    // Base UI goes on to describe function forms, which is more than a table cell can hold.
    .replace(/ Also accepts a function that .*$/, " Also takes a function.")
    .trim();

/** The members of a union. What is inside brackets, or returned by a function, belongs to one member. */
function members(type) {
  const parts = [""];
  let depth = 0;
  for (const piece of type.split(/(=>| \| |[()[\]{}<>])/)) {
    if (piece === "=>" && !depth) return [type];
    if ("([{<".includes(piece) && piece) depth++;
    if (")]}>".includes(piece) && piece) depth--;
    if (piece === " | " && !depth) parts.push("");
    else parts[parts.length - 1] += piece;
  }
  return parts;
}

/** Shortens the parts of a printed type that nobody writes by hand. */
function tidy(type, optional) {
  let text = type
    .replace(/import\("[^"]*"\)\./g, "")
    .replace(/^ComponentRenderFn<.*$/, "ReactElement | function")
    .replace(/ReactElement<[^|]*>/g, "ReactElement")
    .replace(/\bNoInfer<(\w+)>/g, "$1");
  if (optional) {
    text = members(text)
      .filter((part) => part !== "undefined")
      .join(" | ");
  }
  // A lone function type is printed with brackets around it.
  const lone = !text.includes(") | (") && text.match(/^\((\(.*\) => [^|]*)\)$/);
  return lone ? lone[1] : text;
}
