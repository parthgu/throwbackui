// Writes everything that is said about a component from its source, its meta file and its examples.
// Run it with `pnpm docs:generate`. `pnpm build` and `pnpm dev` run it too.
//
//   apps/docs/content/docs/components   a page for each component
//   apps/docs/src/generated             props, example code, the sidebar and the MCP answers
//   apps/docs/public                    the same pages as Markdown, llms.txt, llms-full.txt and DESIGN.md
//   packages/react/dist/docs            the Markdown again, inside the npm package
//
// None of these are in git.
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import postcss from "postcss";
import { groups, loadComponents, read, root } from "./lib/components.mjs";
import { designFile } from "./lib/design.mjs";
import { componentPage, componentPrompt, escape, fence, site, table } from "./lib/page.mjs";
import { readProps } from "./lib/props.mjs";

const write = (path, content) => {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};

const docs = "apps/docs";
const generated = `${docs}/src/generated`;
const pagesFolder = `${docs}/content/docs/components`;
const outputs = [pagesFolder, generated, `${docs}/public/docs`, "packages/react/dist/docs"];
for (const path of outputs) rmSync(join(root, path), { recursive: true, force: true });

const components = await loadComponents();
const byName = new Map(components.map((component) => [component.name, component]));
const props = readProps(components);
const examples = components.flatMap(({ name, examples }) =>
  examples.map((example) => ({ key: `${name}/${example.name}`, ...example })),
);

for (const component of components) {
  const page = componentPage(component, props[component.name], byName, "mdx");
  write(`${pagesFolder}/${component.name}.mdx`, page);
}
write(
  `${pagesFolder}/index.mdx`,
  `---\ntitle: All Components\ndescription: Browse all Throwback UI components.\nwide: true\n---\n\n<Gallery />\n`,
);

// Until the first release, the pages say that the npm package isn't there yet.
const { version } = JSON.parse(read("packages/react/package.json"));
const unreleased = version === "0.0.0" && "The npm package comes with version 0.1. Until then, use shadcn.";

// Changesets writes the changelog. The Releases page shows it.
const changelog = "packages/react/CHANGELOG.md";
const releases = existsSync(join(root, changelog))
  ? read(changelog)
      .replace(/^# .*\n+/, "")
      .replace(/^- [0-9a-f]{7,}: /gm, "- ")
  : "Version 0.1 is the first release, and it isn't out yet.";
write(`${docs}/content/docs/releases.mdx`, read(`${docs}/content/releases.mdx`).replace("<Releases />", escape(releases).trim()));

// Every token with its value, in the groups that the comments in tokens.css make.
const tokens = [];
const rules = postcss.parse(read("packages/react/src/styles/tokens.css")).nodes;
const valuesOf = (theme) => rules.find(({ selector }) => selector === theme).nodes;
const oneLine = ({ value }) => value.replace(/\s+/g, " ");
const darkValues = new Map(valuesOf(".dark").map((node) => [node.prop, node.value && oneLine(node)]));
for (const node of valuesOf(":root")) {
  if (node.type === "comment") tokens.push({ title: node.text.split(/[.:]/)[0], tokens: [] });
  else tokens.at(-1).tokens.push({ name: node.prop, value: oneLine(node), dark: darkValues.get(node.prop) });
}

// Hand-written pages, in the order of nav.json.
const nav = JSON.parse(read(`${docs}/content/nav.json`));
const written = nav.flatMap(({ title: section, pages }) =>
  pages.map((slug) => {
    const raw = read(`${docs}/content/docs/${slug}.mdx`);
    const [, front, body] = raw.match(/^---\n([^]*?)\n---\n([^]*)$/);
    const field = (name) => front.match(new RegExp(`^${name}: (.*)$`, "m"))?.[1].replace(/^"(.*)"$/, "$1");
    const path = slug.replace(/(^|\/)index$/, "");
    return { section, title: field("title"), description: field("description"), path, body };
  }),
);

const list = groups.map((group) => ({
  group,
  items: components.filter((component) => component.group === group),
}));

/** The site's own tags, written as plain Markdown. */
const plain = (body) =>
  body
    .replace(/<Example name="([^"]+)" \/>/g, (_, key) => {
      const example = examples.find((found) => found.key === key);
      if (!example) throw new Error(`There is no example called ${key}.`);
      return fence(example.code);
    })
    .replace(/<Gallery \/>/g, () =>
      list
        .filter(({ items }) => items.length)
        .map(({ group, items }) => `## ${group}\n\n${items.map(entry).join("\n")}`)
        .join("\n\n"),
    )
    .replace(/<Tokens group="([^"]+)" \/>/g, (_, title) => {
      const group = tokens.find((found) => found.title === title);
      if (!group) throw new Error(`There is no group of tokens called ${title}.`);
      const code = (text) => `\`${text}\``;
      const hasDark = group.tokens.some(({ dark }) => dark);
      const row = ({ name, value, dark = value }) => [name, value, ...(hasDark ? [dark] : [])].map(code);
      return `${title}:\n\n${table(["Token", "Value", ...(hasDark ? ["Dark"] : [])], group.tokens.map(row))}`;
    })
    .replace(/<Unreleased \/>/g, unreleased || "")
    // Other tags only wrap text. In a code sample they are the sample.
    .split(/(^```[\s\S]*?^```$)/m)
    .map((part) => (part.startsWith("```") ? part : part.replace(/^<\/?[A-Z][^>]*>\n?/gm, "")))
    .join("")
    .replace(/\]\((\/docs[^)#\s]*)(#[^)]*)?\)/g, (_, path) => `](${site}${path}.md)`)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
const entry = ({ name, title, description }) =>
  `- [${title}](${site}/docs/components/${name}.md): ${description}`;

const markdown = [
  ...written.map((page) => ({
    ...page,
    content: `# ${page.title}\n\n${page.description}\n\n${plain(page.body)}\n`,
  })),
  ...components.map((component) => ({
    path: `components/${component.name}`,
    content: componentPage(component, props[component.name], byName, "md", unreleased),
  })),
];
for (const { path, content } of markdown) {
  write(`${docs}/public/docs${path && `/${path}`}.md`, content);
  write(`packages/react/dist/docs/${path || "index"}.md`, content);
}

const design = designFile(read(`${docs}/content/design.md`), tokens);
write(`${docs}/public/DESIGN.md`, design);
write("packages/react/dist/docs/DESIGN.md", design);

const sections = [...new Set(written.map(({ section }) => section))];
const llms = [
  "# Throwback UI",
  "> Retro-style React components for React 19 and Tailwind CSS 4. Built on Base UI, with the same component names and props as shadcn/ui. Install them from npm, or copy the source with the shadcn CLI.",
  `Every page has a Markdown version at the same address with \`.md\` added. All of them in one file: ${site}/llms-full.txt`,
  ...sections.map((section) => {
    const lines = written
      .filter((page) => page.section === section)
      .map((page) => `- [${page.title}](${site}/docs${page.path && `/${page.path}`}.md): ${page.description}`);
    return `## ${section}\n\n${lines.join("\n")}`;
  }),
  `## Components\n\n${components.map(entry).join("\n")}`,
].join("\n\n");
write(`${docs}/public/llms.txt`, `${llms}\n`);
write(`${docs}/public/llms-full.txt`, markdown.map(({ content }) => content).join("\n---\n\n"));

// What the site needs at build time.
write(
  `${generated}/components.json`,
  JSON.stringify(
    components.map(({ name, title, group, description, examples }) => ({
      name,
      title,
      group,
      description,
      example: `${name}/${examples[0].name}`,
      prompt: componentPrompt(byName.get(name)),
      parts: props[name],
    })),
  ),
);
// For the browser tests, which go through all of them.
write(
  `${generated}/previews.json`,
  JSON.stringify(
    Object.fromEntries(components.map(({ name, examples }) => [name, examples.map((example) => example.name)])),
  ),
);
// The search box loads this when it opens. `words` are found but not shown.
const headings = (body) => [...body.matchAll(/^#{2,3} (.+)$/gm)].map(([, text]) => text);
write(
  `${generated}/search.json`,
  JSON.stringify([
    ...components.map((component) => ({
      title: component.title,
      url: `/docs/components/${component.name}`,
      section: component.group,
      description: component.description,
      words: [
        ...component.examples.map(({ title }) => title),
        ...component.use,
        ...props[component.name].flatMap((part) => [part.name, ...part.props.map(({ name }) => name)]),
      ].join(" "),
    })),
    ...written.map(({ title, path, section, description, body }) => ({
      title,
      url: `/docs${path && `/${path}`}`,
      section,
      description,
      words: headings(body).join(" "),
    })),
  ]),
);
write(`${generated}/tokens.json`, JSON.stringify(tokens));
// What the MCP server answers with. The route imports it, so it is part of the deployed function.
const contentOf = new Map(markdown.map(({ path, content }) => [path, content]));
const hooksOf = (source) =>
  [...source.matchAll(/from "@\/registry\/throwbackui\/hooks\/([\w-]+)"/g)].map(([, hook]) => `packages/react/src/hooks/${hook}.ts`);
write(
  `${generated}/mcp.json`,
  JSON.stringify({
    version,
    components: components.map(({ name, title, group, description, use, avoid, path, source, examples }) => ({
      name,
      title,
      group,
      description,
      use,
      avoid,
      docs: contentOf.get(`components/${name}`),
      examples: examples.map(({ title, code }) => ({ title, code })),
      source: [path, ...hooksOf(source)].map((file) => ({ path: file, code: read(file).trim() })),
    })),
    guides: written.map(({ path, title, section, description, body }) => ({
      name: path || "introduction",
      title,
      section,
      description,
      // The pages that list the tokens also say what they are for.
      tokens: body.includes("<Tokens "),
      content: contentOf.get(path),
    })),
  }),
);
write(`${generated}/release.json`, JSON.stringify({ version, unreleased }));
write(
  `${generated}/nav.json`,
  JSON.stringify([
    ...sections.map((section) => ({
      title: section,
      items: written
        .filter((page) => page.section === section)
        .map((page) => ({ title: page.title, url: `/docs${page.path && `/${page.path}`}` })),
    })),
    ...list
      .filter(({ items }) => items.length)
      .map(({ group, items }) => ({
        title: group,
        component: true,
        items: items.map(({ name, title }) => ({ title, url: `/docs/components/${name}` })),
      })),
  ]),
);
write(
  `${generated}/examples.ts`,
  [
    "// Written by scripts/docs.mjs.",
    'import type { ComponentType } from "react";',
    "",
    "type Example = { title: string; code: string; load: () => Promise<{ default: ComponentType }> };",
    "",
    "export const examples: Record<string, Example> = {",
    ...examples.map(({ key, title, code, path }) => {
      const from = relative(join(root, generated), join(root, path)).replace(/\.tsx$/, "");
      return `  ${JSON.stringify(key)}: { title: ${JSON.stringify(title)}, code: ${JSON.stringify(code)}, load: () => import(${JSON.stringify(from)}) },`;
    }),
    "};",
    "",
  ].join("\n"),
);

console.log(`Wrote ${components.length} component pages and ${written.length} other pages.`);
