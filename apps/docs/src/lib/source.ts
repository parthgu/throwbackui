import { loader } from "fumadocs-core/source";
import { applyMdxPreset } from "fumadocs-mdx/config";
import { defineDocs } from "fumadocs-mdx/macro";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema.extend({ component: z.string().optional(), wide: z.boolean().optional() }),
    // Code samples are highlighted by components/docs/code.tsx, like the examples.
    mdxOptions: applyMdxPreset({ rehypeCodeOptions: false }),
  },
});

export const source = loader(docs.toFumadocsSource(), { baseUrl: "/docs" });
