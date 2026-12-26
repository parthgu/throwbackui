// Prints what changed in the current version, from the changelog that Changesets writes.
import { read } from "./lib/components.mjs";

const { version } = JSON.parse(read("packages/react/package.json"));
const [, notes] = read("packages/react/CHANGELOG.md").split(`\n## ${version}\n`);
if (!notes) throw new Error(`The changelog has nothing about ${version}.`);
console.log(notes.split("\n## ")[0].trim());
