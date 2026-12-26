// Finds colors that are written out instead of taken from a token.
//
// A color counts where it is used as one: in a class, a style, a CSS declaration or a drawing on a
// canvas. Text, comments, links and order numbers such as "#1042" don't count, and neither do the
// colors of an SVG drawing. Those are listed separately as artwork.
import postcss from "postcss";
import { isPlain, lineAt, walk } from "./source.mjs";

const palette =
  "slate gray zinc neutral stone mauve olive mist taupe red orange amber yellow lime green emerald teal cyan sky blue indigo violet purple fuchsia pink rose".split(" ");
const utilities =
  "bg|text|border(?:-[xytrblse]|-b[se])?|divide|outline|ring|ring-offset|inset-ring|shadow|inset-shadow|drop-shadow|text-shadow|decoration|accent|caret|placeholder|fill|stroke|from|via|to|scrollbar-thumb|scrollbar-track";
const paletteClass = new RegExp(`^(?:${utilities})-(?:(?:${palette.join("|")})-\\d{2,3}|black|white)(?:/.+)?$`);
const colorUtility = new RegExp(`^(?:${utilities})-$`);

const named = new Set(
  `aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen`.split(" "),
);

/** The first written-out color in a CSS value. A color made from a token, such as `rgb(from var(--tb-ink) …)`, is fine. */
export function colorIn(value, { names = false } = {}) {
  const text = value.replace(/url\([^)]*\)/gi, " ").replace(/"[^"]*"|'[^']*'/g, " ");
  const hex = text.match(/#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])/i);
  if (hex) return hex[0];
  const call = text.match(/(?<![\w-])(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab|color)\(\s*(?!from\s+var\(|var\()[^)]*\)?/i);
  if (call) return call[0];
  if (!names) return undefined;
  for (const [word] of text.matchAll(/(?<![\w-])[a-z]+(?![\w(-])/gi)) {
    if (named.has(word.toLowerCase())) return word;
  }
  return undefined;
}

const kebab = (name) => (name.startsWith("--") ? name : name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`));

/** Whether a CSS property takes a color. A mask only uses how opaque its colors are. */
const takesColor = (property) =>
  !/mask/.test(property) &&
  /^--|color|^background|^border|^outline|shadow|^fill$|^stroke$|^caret|^accent|^text-decoration|^column-rule|^filter$|^backdrop-filter$/.test(property);

function inProperty(property, value) {
  const name = kebab(property);
  return takesColor(name) ? colorIn(value, { names: true }) : undefined;
}

/** The written-out color in one Tailwind class, after its variants. */
export function colorInClass(token) {
  let depth = 0;
  let start = 0;
  for (const [at, letter] of [...token].entries()) {
    if ("[(".includes(letter)) depth++;
    else if ("])".includes(letter)) depth--;
    else if (letter === ":" && !depth) start = at + 1;
  }
  const utility = token.slice(start).replace(/^!|!$/g, "");
  if (paletteClass.test(utility)) return utility;
  const property = utility.match(/^\[([\w-]+):(.+)\](?:\/.+)?$/);
  if (property) return inProperty(property[1], property[2].replaceAll("_", " ")) && utility;
  const custom = utility.match(/^([a-z-]+-)[[(](.+)[\])](?:\/.+)?$/);
  if (!custom || !colorUtility.test(custom[1])) return undefined;
  return colorIn(custom[2].replaceAll("_", " "), { names: true }) && utility;
}

const inClasses = (text) => text.split(/\s+/).filter(Boolean).map(colorInClass).filter(Boolean);

const colorAttributes = /^(?:fill|stroke|color|stopColor|floodColor|lightingColor|stop-color|flood-color|lighting-color|bgcolor)$/;
const colorName = /colou?rs?$|^(?:background|bg|fill|stroke|tint|accent|gradient)|(?:background|fill|stroke|tint|accent|gradient)s?$/i;

/** The names a file reads its colors from, such as `color` in `style={{ background: item.color }}`. */
function colorSources(program) {
  const names = new Set();
  walk(program, (node, ancestors) => {
    if (node.type !== "Identifier") return;
    const parent = ancestors.at(-1);
    if (parent.type === "MemberExpression" && parent.object === node) return;
    const attributeName = ancestors.findLast(({ type }) => type === "JSXAttribute")?.name.name;
    if (attributeName === "style") {
      const property = ancestors.findLast((one) => one.type === "Property" && one.key !== node);
      const key = property?.key.name ?? property?.key.value;
      if (typeof key === "string" && takesColor(kebab(key))) names.add(node.name);
    } else if (colorAttributes.test(attributeName)) names.add(node.name);
  });
  return names;
}

function inCode(path, { text, program }) {
  const colors = [];
  const artwork = [];
  const sources = colorSources(program);
  walk(program, (node, ancestors) => {
    const isString = node.type === "Literal" && typeof node.value === "string";
    if (!isString && node.type !== "TemplateElement") return;
    const parent = ancestors.at(-1);
    if (/^(?:Import|ExportNamed|ExportAll|TSLiteral|TSExternal)/.test(parent?.type)) return;
    const value = isString ? node.value : (node.value.cooked ?? node.value.raw);
    if (/^\s*data:/.test(value)) return;
    const add = (list, found) => list.push({ path, line: lineAt(text, node.start), value: found });

    const classes = inClasses(value);
    if (classes.length) return classes.forEach((found) => add(colors, found));

    // Code in an event handler is not the value of an attribute.
    const attributeAt = ancestors.findLastIndex(({ type }) => type === "JSXAttribute" || type === "BlockStatement");
    const attributeName = ancestors[attributeAt]?.name?.name;
    const inAttribute = attributeName !== undefined && !/^(?:on[A-Z]|ref$)/.test(attributeName);
    // The key of a property, unless this string is the key itself.
    const property = ancestors.findLast((one) => one.type === "Property" && one.key !== node);
    const key = property && !property.computed ? (property.key.name ?? property.key.value) : undefined;
    const declared = ancestors.findLast(({ type }) => type === "VariableDeclarator");
    const typed = ancestors.some((one) => {
      const type = one.type === "VariableDeclarator" ? one.id.typeAnnotation : /^TS(?:As|Satisfies)Expression$/.test(one.type) && one.typeAnnotation;
      return type && /CSSProperties/.test(text.slice(type.start, type.end));
    });

    if (attributeName === "style" || (!inAttribute && typed)) {
      if (typeof key === "string") {
        const found = inProperty(key, value);
        if (found) add(colors, found);
      }
      return;
    }
    if (inAttribute) {
      if (!colorAttributes.test(attributeName)) return;
      const found = colorIn(value, { names: true });
      if (!found) return;
      const element = ancestors[attributeAt - 1];
      const drawing = ancestors.some((one) => one.type === "JSXElement" && one.openingElement.name.name === "svg");
      return add(drawing && isPlain(element.name) ? artwork : colors, found);
    }

    // Drawing on a canvas, or setting a style by hand.
    const assigned = ancestors.findLast(({ type }) => type === "AssignmentExpression");
    const target = assigned?.left.type === "MemberExpression" ? assigned.left : undefined;
    if (target && (/^(?:fillStyle|strokeStyle|shadowColor)$/.test(target.property.name) || target.object.property?.name === "style")) {
      const found = colorIn(value, { names: true });
      if (found) add(colors, found);
      return;
    }

    // A list or an object that is used as a color somewhere else.
    const meant = colorName.test(key ?? "") || colorName.test(declared?.id.name ?? "");
    const whole = value.match(/^#(?:[\da-f]{8}|[\da-f]{6})$/i) && /[a-f]/i.test(value);
    if (sources.has(key) || sources.has(declared?.id.name)) {
      const found = colorIn(value, { names: true });
      if (found) return add(colors, found);
    }
    const found = colorIn(value);
    if (found && (meant || whole || !found.startsWith("#"))) add(colors, found);
  });
  return { colors, artwork };
}

function inStyles(path, text, firstLine = 1) {
  const colors = [];
  const tokens = [];
  let sheet;
  try {
    sheet = postcss.parse(text);
  } catch {
    return { colors, tokens };
  }
  sheet.walkDecls((node) => {
    const found = inProperty(node.prop, node.value);
    if (!found) return;
    // Changing the --tb- variables is how the docs say to theme an app.
    const list = node.prop.startsWith("--tb-") ? tokens : colors;
    list.push({ path, line: node.source.start.line + firstLine - 1, value: `${node.prop}: ${found}` });
  });
  sheet.walkAtRules("apply", (node) => {
    for (const value of inClasses(node.params)) {
      colors.push({ path, line: node.source.start.line + firstLine - 1, value });
    }
  });
  return { colors, tokens };
}

/** Every written-out color in one file. `code` is its parsed form, if it is a code file. */
export function findColors(path, text, code) {
  const none = { colors: [], artwork: [], tokens: [] };
  if (code) return { ...none, ...inCode(path, code) };
  if (path.endsWith(".css")) return { ...none, ...inStyles(path, text) };
  if (path.endsWith(".html")) {
    const colors = [];
    for (const { 1: classes, index } of text.matchAll(/\sclass="([^"]*)"/g)) {
      for (const value of inClasses(classes)) colors.push({ path, line: lineAt(text, index), value });
    }
    for (const { 1: css, index } of text.matchAll(/<style[^>]*>([^]*?)<\/style>/g)) {
      colors.push(...inStyles(path, css, lineAt(text, index)).colors);
    }
    return { ...none, colors };
  }
  return none;
}

