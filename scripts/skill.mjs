// Writes the list of components in the agent skill from the meta files.
//
//   pnpm skill         writes skills/throwbackui/references/components.md
//   pnpm skill:check   fails if it is out of date
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { groups, loadComponents, read, root } from "./lib/components.mjs";

const file = "skills/throwbackui/references/components.md";
const components = await loadComponents();
const bullets = (lines) => lines.map((line) => `- ${line}`).join("\n");

const content = `${[
  "<!-- Written by scripts/skill.mjs from the meta file of each component. Don't edit it. -->",
  "# Which component to use",
  "Each name is also the import path and the page name: `button` is `@throwbackui/react/button` and `https://throwbackui.com/docs/components/button.md`.",
  ...groups.flatMap((group) => {
    const items = components.filter((component) => component.group === group);
    if (!items.length) return [];
    return [
      `## ${group}`,
      ...items.map(({ name, title, description, use, avoid }) =>
        [
          `### ${title} (\`${name}\`)`,
          description,
          `Use it when:\n\n${bullets(use)}`,
          avoid.length && `When to use something else:\n\n${bullets(avoid)}`,
        ]
          .filter(Boolean)
          .join("\n\n"),
      ),
    ];
  }),
].join("\n\n")}\n`;

if (process.argv[2] === "--check") {
  if (read(file) !== content) {
    console.error(`${file} is out of date. Run \`pnpm skill\`.`);
    process.exit(1);
  }
} else {
  mkdirSync(dirname(join(root, file)), { recursive: true });
  writeFileSync(join(root, file), content);
}
