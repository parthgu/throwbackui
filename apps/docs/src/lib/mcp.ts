// What the tools of the MCP server answer. scripts/docs.mjs writes the data, from the same text as
// the Markdown pages. app/mcp/route.ts is the server.
import data from "../generated/mcp.json";
import index from "../generated/search.json";

export const { version } = data;
export const parts = ["docs", "props", "examples", "source"] as const;
export type Part = (typeof parts)[number];
export type Answer = { text: string; isError?: boolean };

const { components, guides } = data;

type Entry = { name: string; title: string; kind: "component" | "guide" };
const entries: Entry[] = [
  ...components.map(({ name, title }) => ({ name, title, kind: "component" as const })),
  ...guides.map(({ name, title }) => ({ name, title, kind: "guide" as const })),
];

const fence = (code: string) => `\`\`\`tsx\n${code}\n\`\`\``;
const bullets = (lines: string[]) => lines.map((line) => `- ${line}`).join("\n");

/** "Date Picker", "DatePicker" and "date-picker" are the same name. */
const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const named = <T extends { name: string; title: string }>(items: T[], name: string) =>
  items.find((item) => [item.name, item.title, item.name.split("/").at(-1)!].some((known) => plain(known) === plain(name)));

/** Lists every component and guide, or finds the ones that fit a description. */
export function searchDocs(query = ""): Answer {
  if (!query.trim()) return { text: overview() };
  const found = search(query).slice(0, 5);
  if (!found.length) return { text: `Nothing matches "${query}". This is everything there is:\n\n${overview()}` };
  const blocks = found.map((entry) => {
    if (entry.kind === "guide") {
      return `## ${entry.name} (guide)\n\n${named(guides, entry.name)!.description}`;
    }
    const { name, group, description, use, avoid } = named(components, entry.name)!;
    return [
      `## ${name} (component, ${group})`,
      description,
      `Use it when:\n\n${bullets(use)}`,
      avoid.length && `When to use something else:\n\n${bullets(avoid)}`,
    ]
      .filter(Boolean)
      .join("\n\n");
  });
  return { text: blocks.join("\n\n") };
}

function overview() {
  const line = ({ name, description }: { name: string; description: string }) => `${name}: ${description}`;
  const groups = Map.groupBy(components, ({ group }) => group);
  return [
    `# Throwback UI ${version}`,
    ...[...groups].map(([group, items]) => `## Components: ${group}\n\n${bullets(items.map(line))}`),
    `## Guides\n\n${bullets(guides.map(line))}`,
  ].join("\n\n");
}

/** One component: its whole page, or only the part that is asked for. */
export function getComponent(name: string, part: Part = "docs"): Answer {
  const component = named(components, name);
  if (!component) return unknown("component", name);
  const { title, docs, examples, source } = component;
  if (part === "docs") return { text: docs };
  if (part === "props") {
    return { text: `# ${title}: props\n\n${docs.split("\n## Props\n").at(-1)!.split("\n## Related\n")[0]!.trim()}\n` };
  }
  if (part === "examples") {
    return { text: [`# ${title}: examples`, ...examples.map(({ title, code }) => `## ${title}\n\n${fence(code)}`)].join("\n\n") };
  }
  return { text: [`# ${title}: source`, ...source.map(({ path, code }) => `## ${path}\n\n${fence(code)}`)].join("\n\n") };
}

export function getGuide(name: string): Answer {
  const guide = named(guides, name);
  return guide ? { text: guide.content } : unknown("guide", name);
}

/** The design rules, then the pages that list the tokens. */
export function getTokens(): Answer {
  const pages = [named(guides, "design-principles")!, ...guides.filter(({ tokens }) => tokens)];
  return { text: pages.map(({ content }) => content).join("\n---\n\n") };
}

function unknown(kind: Entry["kind"], name: string): Answer {
  const close = closest(name);
  return {
    isError: true,
    text: [
      `There is no ${kind} called "${name}".`,
      close.length && `The closest names:\n\n${bullets(close.map((entry) => `${entry.name} (${entry.kind})`))}`,
      "Call search_docs without a query to list every name.",
    ]
      .filter(Boolean)
      .join("\n\n"),
  };
}

/** Names that contain the wanted one or the other way around, then similar spelling, then search results. */
function closest(name: string) {
  const wanted = plain(name);
  if (!wanted) return [];
  const spelled = entries
    .map((entry) => {
      const known = plain(entry.name.split("/").at(-1)!);
      const inside = known.includes(wanted) || wanted.includes(known);
      return { entry, far: inside ? 0 : distance(known, wanted) / Math.max(known.length, wanted.length) };
    })
    .filter(({ far }) => far <= 0.4)
    .sort((a, b) => a.far - b.far)
    .map(({ entry }) => entry);
  return [...new Set([...spelled, ...search(name)])].slice(0, 4);
}

/** Pages by the words they share with the query. Rare words count more, and so do words in a title. */
function search(query: string): Entry[] {
  // "AlertDialog" is two words.
  const all = [...new Set(query.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().match(/[a-z0-9]+/g))];
  // Short words, such as "a" and "for", only count if there are no others.
  const long = all.filter((word) => word.length > 3);
  const words = long.length
    ? // Matches the start of a word, so that "dates" and "date" find each other.
      long.map((word) => new RegExp(`\\b${word.replace(/s$/, "")}`, "i"))
    : all.map((word) => new RegExp(`\\b${word}\\b`, "i"));
  const scores = index.map(() => 0);
  for (const word of words) {
    const weights = index.map(({ title, description, words }) =>
      word.test(title) ? 4 : word.test(description) ? 2 : word.test(words) ? 1 : 0,
    );
    const pages = weights.filter(Boolean).length;
    weights.forEach((weight, at) => (scores[at]! += weight * Math.log(index.length / (pages || 1))));
  }
  const best = Math.max(...scores);
  return index
    .map(({ url }, at) => ({ entry: byUrl.get(url)!, score: scores[at]! }))
    .filter(({ score }) => score > 0 && score >= best / 3)
    .sort((a, b) => b.score - a.score)
    .map(({ entry }) => entry);
}

const byUrl = new Map(
  entries.map((entry) => [
    entry.kind === "component" ? `/docs/components/${entry.name}` : `/docs/${entry.name}`.replace(/\/introduction$/, ""),
    entry,
  ]),
);

/** How many letters have to change to get from one word to the other. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, at) => at);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1]! + 1, row[j]! + 1, row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length]!;
}
