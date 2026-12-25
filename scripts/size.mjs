// Fails if a component is over its size budget: 3 KB gzipped for its own code, without Base UI,
// React DayPicker or the other components it uses. Run `pnpm build` first.
import { gzipSync } from "node:zlib";
import { loadComponents, read } from "./lib/components.mjs";

const budget = 3000;
const sizes = (await loadComponents()).map(({ name }) => ({
  name,
  bytes: gzipSync(read(`packages/react/dist/${name}.js`), { level: 9 }).length,
}));
for (const { name, bytes } of sizes.toSorted((a, b) => b.bytes - a.bytes)) {
  console.log(`${String(bytes).padStart(5)} B  ${name}${bytes > budget ? `  over the budget of ${budget} B` : ""}`);
}
if (sizes.some(({ bytes }) => bytes > budget)) process.exit(1);
