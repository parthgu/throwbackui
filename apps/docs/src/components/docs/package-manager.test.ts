import { expect, it } from "vitest";
import { commandsFor, hasCommands } from "./package-manager";

const code = `npx shadcn@latest init
npm install @throwbackui/react @base-ui/react
claude mcp add npx`;

it("keeps the commands for npm", () => {
  expect(commandsFor(code, "npm")).toBe(code);
});

it.each([
  ["pnpm", "pnpm dlx shadcn@latest init", "pnpm add @throwbackui/react @base-ui/react"],
  ["yarn", "yarn dlx shadcn@latest init", "yarn add @throwbackui/react @base-ui/react"],
  ["bun", "bunx --bun shadcn@latest init", "bun add @throwbackui/react @base-ui/react"],
] as const)("rewrites them for %s", (manager, run, add) => {
  expect(commandsFor(code, manager).split("\n")).toEqual([run, add, "claude mcp add npx"]);
});

it("finds samples that have such a command", () => {
  expect(hasCommands(code)).toBe(true);
  expect(hasCommands("claude mcp add npx")).toBe(false);
  expect(hasCommands("npxyz")).toBe(false);
});
