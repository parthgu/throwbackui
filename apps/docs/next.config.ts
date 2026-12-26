import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";

const config: NextConfig = {
  // The Markdown files in public are for agents, so say what they are.
  headers: async () =>
    ["/docs/:path*.md", "/DESIGN.md"].map((source) => ({
      source,
      headers: [{ key: "Content-Type", value: "text/markdown; charset=utf-8" }],
    })),
};

export default createMDX()(config);
