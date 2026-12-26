import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";

const config: NextConfig = {
  // The Markdown pages in public/docs are for agents, so say what they are.
  headers: async () => [
    { source: "/docs/:path*.md", headers: [{ key: "Content-Type", value: "text/markdown; charset=utf-8" }] },
  ],
};

export default createMDX()(config);
