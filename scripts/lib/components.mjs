// Finds every component. A component is a folder in packages/react/src/components with a source
// file and a meta file of the same name, so adding one needs no list to be edited.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { groups } from "../../packages/react/src/meta.ts";

export const root = fileURLToPath(new URL("../..", import.meta.url));
export const read = (path) => readFileSync(join(root, path), "utf8");
export { groups };

const folder = "packages/react/src/components";

export async function loadComponents() {
  const names = readdirSync(join(root, folder)).filter((name) =>
    existsSync(join(root, folder, name, `${name}.tsx`)),
  );
  const components = await Promise.all(
    names.map(async (name) => {
      const file = join(root, folder, name, `${name}.meta.ts`);
      if (!existsSync(file)) throw new Error(`${name} needs a ${name}.meta.ts.`);
      const { default: meta } = await import(pathToFileURL(file).href);
      const path = `${folder}/${name}/${name}.tsx`;
      const examples = meta.examples.map((example) => {
        const examplePath = `${folder}/${name}/examples/${example.name}.tsx`;
        return { ...example, path: examplePath, code: read(examplePath).trim() };
      });
      return { ...meta, name, path, source: read(path), examples };
    }),
  );

  // shadcn changes the size of these in the projects it sets up, so the two installs would differ.
  for (const { name, source, examples } of components) {
    const code = [source, ...examples.map((example) => example.code)].join("\n");
    const named = code.match(/\brounded(?:-[a-z]{1,2})?-(?:xs|sm|md|lg|[2-4]?xl)\b/);
    if (named) throw new Error(`${name} uses ${named[0]}. Use a token or a size, such as rounded-[8px].`);
  }

  const known = new Set(names);
  for (const component of components) {
    const { name, group, related } = component;
    if (!groups.includes(group)) throw new Error(`${name} is in an unknown group: ${group}.`);
    const missing = related.filter((other) => !known.has(other));
    if (missing.length) console.warn(`${name} links to components that don't exist yet: ${missing}.`);
    component.related = related.filter((other) => known.has(other));
  }
  return components.sort(
    (a, b) =>
      groups.indexOf(a.group) - groups.indexOf(b.group) || a.title.localeCompare(b.title, "en"),
  );
}
