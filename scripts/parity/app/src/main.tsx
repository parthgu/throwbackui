import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./same.css";

// One example per address: /?button/basic
const examples = import.meta.glob<{ default: ComponentType }>("./examples/*/*.tsx");
const load = examples[`./examples/${location.search.slice(1)}.tsx`];
if (!load) throw new Error("There is no such example.");
const { default: Example } = await load();

createRoot(document.getElementById("root")!).render(
  <main className="flex min-h-dvh items-center justify-center p-5">
    <Example />
  </main>,
);
