// Fails if a component is over its size budget: 3 KB gzipped for its own code, without Base UI,
// React DayPicker or the other components it uses. This is before an app minifies it, which takes
// off about a quarter. Run `pnpm build` first.
import { gzipSync } from "node:zlib";
import { loadComponents, read } from "./lib/components.mjs";

// Date Picker reads typed dates in every language. Sidebar has 24 parts. Message Scroller has all of
// its scroll behavior in it, instead of a package.
const budgets = { "date-picker": 6000, sidebar: 5000, "message-scroller": 4700 };
const budgetFor = (name) => budgets[name] ?? 3000;
const sizes = (await loadComponents()).map(({ name }) => ({
  name,
  bytes: gzipSync(read(`packages/react/dist/${name}.js`), { level: 9 }).length,
}));
for (const { name, bytes } of sizes.toSorted((a, b) => b.bytes - a.bytes)) {
  console.log(`${String(bytes).padStart(5)} B  ${name}${bytes > budgetFor(name) ? `  over the budget of ${budgetFor(name)} B` : ""}`);
}
if (sizes.some(({ name, bytes }) => bytes > budgetFor(name))) process.exit(1);
