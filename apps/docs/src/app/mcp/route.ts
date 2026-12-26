// The MCP server at throwbackui.com/mcp. It only reads, keeps no state and has no sign-in, so every
// request stands on its own. lib/mcp.ts has the answers.
import {
  createMcpHandler,
  localhostAllowedOrigins,
  McpServer,
  originValidationResponse,
} from "@modelcontextprotocol/server";
import { z } from "zod";
import { type Answer, getComponent, getGuide, getTokens, parts, searchDocs, version } from "@/lib/mcp";

const reply = ({ text, isError }: Answer) => ({ content: [{ type: "text" as const, text }], isError });
const annotations = { readOnlyHint: true, openWorldHint: false };
const name = z.string().trim().min(1).max(100);
const hour = { ttlMs: 60 * 60 * 1000, cacheScope: "public" as const };

const handler = createMcpHandler(
  () => {
    const server = new McpServer(
      { name: "throwbackui", title: "Throwback UI", version, websiteUrl: "https://throwbackui.com" },
      {
        instructions: `Docs, source and design tokens of Throwback UI ${version}, a React component library. Find a component with search_docs and read it with get_component before you use it. Don't guess props.`,
        // The tools only change when the site is deployed, so there is nothing to subscribe to.
        capabilities: { tools: { listChanged: false } },
        cacheHints: { "tools/list": hour, "server/discover": hour },
      },
    );

    server.registerTool(
      "search_docs",
      {
        title: "Search the docs",
        description:
          "Find the Throwback UI component or guide for a need, with when to use it and what to use instead. Without a query, lists every component and guide.",
        inputSchema: z.object({
          query: z.string().trim().max(200).optional().describe('What you need, such as "pick a date"'),
        }),
        annotations,
      },
      ({ query }) => reply(searchDocs(query)),
    );

    server.registerTool(
      "get_component",
      {
        title: "Get a component",
        description: "Read about one Throwback UI component before you write code with it.",
        inputSchema: z.object({
          name: name.describe('Such as "date-picker"'),
          part: z
            .enum(parts)
            .default("docs")
            .describe(
              "docs: the whole page, with install, examples, accessibility and props. props or examples: only that. source: the TypeScript source",
            ),
        }),
        annotations,
      },
      ({ name, part }) => reply(getComponent(name, part)),
    );

    server.registerTool(
      "get_guide",
      {
        title: "Get a guide",
        description: "Read a Throwback UI guide, such as quick-start, frameworks, theming or composition.",
        inputSchema: z.object({ name: name.describe("A name from search_docs") }),
        annotations,
      },
      ({ name }) => reply(getGuide(name)),
    );

    server.registerTool(
      "get_tokens",
      {
        title: "Get the design tokens",
        description:
          "Get the Throwback UI design rules, CSS variables with their values, and Tailwind classes. Use it before you style anything the library has no component for.",
        annotations,
      },
      () => reply(getTokens()),
    );

    return server;
  },
  // A subscription would keep the function running for nothing.
  { maxSubscriptions: 0, maxRequestBodySize: 64 * 1024 },
);

// Clients outside a browser send no Origin and always pass. Of websites, only this one and tools
// running on the developer's own computer do, because the MCP spec requires a check.
const origins = ["throwbackui.com", ...localhostAllowedOrigins()];

function withCors(response: Response) {
  response.headers.set("Access-Control-Allow-Origin", "*");
  return response;
}

export async function POST(request: Request) {
  return originValidationResponse(request, origins) ?? withCors(await handler.fetch(request));
}

export function OPTIONS(request: Request) {
  return (
    originValidationResponse(request, origins) ??
    withCors(
      new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Methods": "POST",
          "Access-Control-Allow-Headers": "*",
          "Access-Control-Max-Age": "86400",
        },
      }),
    )
  );
}

/** A browser gets the docs page. Clients that ask for a stream learn that there is none. */
export function GET(request: Request) {
  if (request.headers.get("accept")?.includes("text/html")) {
    return new Response(null, { status: 307, headers: { Location: "/docs/agents/mcp", Vary: "Accept" } });
  }
  return new Response(null, { status: 405, headers: { Allow: "POST, OPTIONS", Vary: "Accept" } });
}
