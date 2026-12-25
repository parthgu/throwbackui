import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^@\/registry\/throwbackui\/ui\/(.+)$/,
        replacement: `${fileURLToPath(new URL("./src/components", import.meta.url))}/$1/$1.tsx`,
      },
    ],
  },
  test: { environment: "jsdom" },
});
