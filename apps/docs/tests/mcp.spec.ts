// Talks to the MCP server of the built site with the official client. The answers themselves are
// tested in src/lib/mcp.test.ts.
import { readFileSync } from "node:fs";
import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { expect, test } from "./test";

test.skip(({ browserName }) => browserName !== "chromium", "The server is the same for every browser.");

const names: string[] = Object.keys(
  JSON.parse(readFileSync(new URL("../src/generated/previews.json", import.meta.url), "utf8")),
);

// The current protocol has no handshake. Most clients still use the older one, which starts with "initialize".
for (const [era, mode] of [["modern", "auto"], ["legacy", "legacy"]] as const) {
  test(`a client can use every tool (${era} protocol)`, async ({ baseURL }) => {
    const client = new Client({ name: "throwbackui-tests", version: "1.0.0" }, { versionNegotiation: { mode } });
    await client.connect(new StreamableHTTPClientTransport(new URL("/mcp", baseURL)));
    expect(client.getProtocolEra()).toBe(era);
    expect(client.getServerVersion()).toMatchObject({ name: "throwbackui" });
    expect(client.getInstructions()).toContain("search_docs");

    const { tools } = await client.listTools();
    expect(tools.map(({ name }) => name)).toEqual(["search_docs", "get_component", "get_guide", "get_tokens"]);
    for (const { description, annotations } of tools) {
      expect(description).toBeTruthy();
      expect(annotations).toMatchObject({ readOnlyHint: true });
    }

    const call = async (name: string, args: Record<string, unknown> = {}) => {
      const { content, isError } = await client.callTool({ name, arguments: args });
      const [block] = content;
      if (content.length !== 1 || block?.type !== "text") throw new Error(`${name} didn't answer with one text.`);
      return { text: block.text, isError: Boolean(isError) };
    };

    const all = await call("search_docs");
    for (const name of names) expect(all.text).toContain(`- ${name}: `);
    expect((await call("search_docs", { query: "pick a date" })).text).toMatch(/^## date-picker /);
    expect((await call("get_component", { name: "button" })).text).toMatch(/^# Button\n[^]*\n## Props\n/);
    expect((await call("get_component", { name: "button", part: "props" })).text).toMatch(/^# Button: props\n/);
    expect((await call("get_component", { name: "button", part: "examples" })).text).toMatch(/^# Button: examples\n/);
    expect((await call("get_component", { name: "button", part: "source" })).text).toContain("buttonVariants = cva(");
    expect((await call("get_guide", { name: "quick-start" })).text).toMatch(/^# Quick Start\n/);
    expect((await call("get_tokens")).text).toContain("| `--tb-canvas` |");

    const wrong = await call("get_component", { name: "buton" });
    expect(wrong.isError).toBe(true);
    expect(wrong.text).toContain('There is no component called "buton".');
    expect(wrong.text).toContain("- button (component)");

    for (const args of [{}, { name: "" }, { name: "x".repeat(101) }, { name: "button", part: "tests" }, { name: 1 }]) {
      const { text, isError } = await call("get_component", args);
      expect(isError, JSON.stringify(args)).toBe(true);
      expect(text).toContain("Invalid arguments");
    }
    await client.close();
  });
}

const list = {
  headers: { accept: "application/json, text/event-stream" },
  data: { jsonrpc: "2.0", id: 1, method: "tools/list" },
};

test("only this site and local tools can call it from a browser", async ({ request }) => {
  for (const origin of [undefined, "https://throwbackui.com", "http://localhost:6274", "http://127.0.0.1:8080"]) {
    const response = await request.post("/mcp", { ...list, headers: { ...list.headers, ...(origin && { origin }) } });
    expect(response.status(), origin).toBe(200);
    expect(response.headers()["access-control-allow-origin"]).toBe("*");
  }
  for (const origin of ["https://example.com", "https://throwbackui.com.example.com", "null"]) {
    const headers = { ...list.headers, origin };
    expect((await request.post("/mcp", { ...list, headers })).status(), origin).toBe(403);
    expect((await request.fetch("/mcp", { method: "OPTIONS", headers: { origin } })).status(), origin).toBe(403);
  }
  const preflight = await request.fetch("/mcp", { method: "OPTIONS", headers: { origin: "http://localhost:6274" } });
  expect(preflight.status()).toBe(204);
  expect(preflight.headers()).toMatchObject({
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "POST",
    "access-control-allow-headers": "*",
  });
});

test("the docs page lists every tool", async ({ request }) => {
  const answer = await (await request.post("/mcp", list)).text();
  const page = await (await request.get("/docs/agents/mcp.md")).text();
  const tools = [...answer.matchAll(/"name":"(\w+)","title"/g)].map(([, name]) => name);
  expect(tools).toHaveLength(4);
  for (const name of tools) expect(page).toContain(`| \`${name}\` |`);
});

test("only answers POST, and sends people to the docs page", async ({ page, request }) => {
  for (const method of ["GET", "HEAD", "DELETE", "PUT"]) {
    const response = await request.fetch("/mcp", { method, headers: { accept: "text/event-stream" } });
    expect(response.status(), method).toBe(405);
  }
  await page.goto("/mcp");
  await expect(page).toHaveURL("/docs/agents/mcp");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("MCP Server");
});

test("rejects bodies that are too large or not JSON", async ({ request }) => {
  const send = (data: string, type = "application/json") =>
    request.post("/mcp", { headers: { ...list.headers, "content-type": type }, data: Buffer.from(data) });
  expect((await send(JSON.stringify({ ...list.data, params: { query: "x".repeat(70_000) } }))).status()).toBe(413);
  expect((await send("{")).status()).toBe(400);
  expect((await send("<p>", "text/html")).status()).toBe(415);
});
