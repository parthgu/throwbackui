import type { Manager } from "./choices";

const add = { npm: "npm install", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" };
const run = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx --bun" };

const command = /^(npm install|npx)(?= )/gm;

export const hasCommands = (code: string) => code.search(command) !== -1;

/** Rewrites commands for npm to another package manager. */
export const commandsFor = (code: string, manager: Manager) =>
  code.replace(command, (found) => (found === "npx" ? run : add)[manager]);
