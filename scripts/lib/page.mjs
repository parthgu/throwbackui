// Writes one component's page. The same function makes the MDX for the site and the Markdown for
// agents, so both always say the same thing.
export const site = "https://throwbackui.com";

const base = "https://base-ui.com/react/components";
const source = "https://github.com/parthgu/throwbackui/blob/main";

export function componentPage(component, parts, byName, target, unreleased) {
  const mdx = target === "mdx";
  const text = (value) => (mdx ? escape(value) : value);
  const { name, title, description, examples, related, shadcn, baseUi } = component;
  const link = (other) => `[${other.title}](${mdx ? "" : site}/docs/components/${other.name}${mdx ? "" : ".md"})`;
  const show = (example) => (mdx ? `<Example name="${name}/${example.name}" />` : fence(example.code));
  const [hero, ...more] = examples;
  const out = [];
  const add = (...blocks) => out.push(...blocks.filter(Boolean));

  add(
    mdx
      ? `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\ncomponent: ${name}\n---`
      : `# ${title}\n\n${description}`,
    show(hero),
  );

  add("## Install");
  if (mdx) add(`<Install name="${name}" />`);
  else {
    add(
      `With shadcn, which copies the source into your project:\n\n${fence(`npx shadcn@latest add parthgu/throwbackui/${name}`, "bash")}`,
      `Or from npm:\n\n${fence(`npm install @throwbackui/react @base-ui/react`, "bash")}`,
      "For pnpm, use `pnpm dlx` and `pnpm add`. For Yarn, use `yarn dlx` and `yarn add`. For Bun, use `bunx --bun` and `bun add`.",
      unreleased,
      `The examples import from the npm package. After a shadcn install, import from \`@/components/ui/${name}\` instead.`,
    );
  }

  add("## When to use it", bullets(component.use, text));
  if (component.avoid.length) add("When to use something else:", bullets(component.avoid, text));

  if (more.length) add("## Examples");
  for (const example of more) {
    add(`### ${example.title}`, example.description && text(example.description), show(example));
  }

  if (component.anatomy) add("## Parts", "The structure of the component:", fence(component.anatomy.trim()));

  add("## Customizing");
  for (const { text: line, code } of component.customize) {
    add(text(line), code && fence(code.trim(), code.trim().startsWith("<") ? "tsx" : "css"));
  }

  add("## Keyboard and screen readers");
  if (component.keyboard?.length) {
    add(table(["Key", "Action"], component.keyboard.map((row) => row.map(text))));
  }
  add(bullets(component.accessibility, text));

  add("## Props");
  for (const part of parts) {
    add(`### ${part.name}`, part.description && text(part.description));
    if (part.props.length) {
      if (mdx) add(`<Props component="${name}" part="${part.name}" />`);
      else {
        const cell = (value) => value.replaceAll("|", "\\|");
        add(
          table(
            ["Prop", "Type", "Default", "Description"],
            part.props.map((prop) => [
              `\`${prop.name}\`${prop.required ? " (required)" : ""}`,
              `\`${cell(prop.type)}\``,
              prop.default ? `\`${cell(prop.default)}\`` : "",
              cell(prop.description),
            ]),
          ),
        );
      }
    }
    if (part.inherits.length) {
      const names = part.inherits.map((from) => from.replace(/^(Base UI )?(.*)$/, (_, base, of) => `${base ? "Base UI's " : ""}\`${of}\``)).join(" and ");
      add(`${part.props.length ? "Also accepts" : "Accepts"} all props of ${names}.`);
    }
  }

  add("## Related");
  add(
    bullets(
      [
        ...related.map((other) => {
          const to = byName.get(other);
          return `${link(to)}: ${to.description}`;
        }),
        `[Source on GitHub](${source}/${component.path})`,
        baseUi && `[${pageTitle(baseUi)} in the Base UI docs](${base}/${baseUi})`,
        shadcn && `[${pageTitle(shadcn.page)} in the shadcn/ui docs](https://ui.shadcn.com/docs/components/base/${shadcn.page})`,
      ].filter(Boolean),
      text,
    ),
  );
  if (shadcn?.differences?.length) {
    add("Differences from shadcn/ui:", bullets(shadcn.differences, text));
  }

  return `${out.join("\n\n")}\n`;
}

/** What the "Copy prompt" button puts on the clipboard. */
export function componentPrompt({ name, title, description }) {
  return [
    `Use the ${title} component from Throwback UI in this project. ${description}`,
    `Read ${site}/docs/components/${name}.md first. It has the props, examples and usage notes.`,
    `Install it with \`npx shadcn@latest add parthgu/throwbackui/${name}\`, unless this project already uses the \`@throwbackui/react\` package.`,
    `Use the \`--tb-*\` tokens for colors, corners and shadows. Don't hard-code values.`,
  ].join("\n");
}

/** "radio-group" is called "Radio Group" there, whatever ours is called. */
const pageTitle = (slug) => slug.replace(/(^|-)(\w)/g, (_, dash, letter) => `${dash && " "}${letter.toUpperCase()}`);

export const fence = (code, lang = "tsx") => `\`\`\`${lang}\n${code}\n\`\`\``;

const bullets = (lines, text) => lines.map((line) => `- ${text(line)}`).join("\n");

export const table = (head, rows) =>
  [head, head.map(() => "---"), ...rows].map((row) => `| ${row.join(" | ")} |`).join("\n");

/** MDX reads `{` and `<` as code, except inside backticks. */
export const escape = (value) =>
  value
    .split(/(`[^`]*`)/)
    .map((part) => (part.startsWith("`") ? part : part.replace(/[{<]/g, "\\$&")))
    .join("");
