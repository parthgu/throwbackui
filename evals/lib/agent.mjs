// Runs Claude Code on one prompt, without anything from the setup of whoever runs it.
import { execFileSync, spawn } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { homedir } from "node:os";
import { join } from "node:path";
import { root } from "../../scripts/lib/components.mjs";

const tools = ["Read", "Glob", "Grep", "Edit", "Write", "Bash", "Skill", "WebFetch"];
// Reading and editing inside the app needs no entry here. Everything else is refused.
const allowed = [
  ...["build", "typecheck"].flatMap((script) => [`Bash(npm run ${script})`, `Bash(npm --prefix * run ${script})`]),
  "Bash(npx tsc)",
  "Bash(npx tsc *)",
  "Skill",
  "WebFetch(domain:throwbackui.com)",
];

/** Only what Claude Code needs to start and sign in. Other variables could change how it behaves. */
function environment(extra) {
  const keep = ["PATH", "HOME", "USER", "LOGNAME", "SHELL", "TMPDIR", "LANG", "ANTHROPIC_API_KEY", "CLAUDE_CODE_OAUTH_TOKEN"];
  return {
    ...Object.fromEntries(keep.filter((name) => process.env[name]).map((name) => [name, process.env[name]])),
    CLAUDE_CODE_DISABLE_AUTO_MEMORY: "1",
    ENABLE_CLAUDEAI_MCP_SERVERS: "false",
    // Every command starts in the app, so `npm run build` still works after a `cd`.
    CLAUDE_BASH_MAINTAIN_PROJECT_WORKING_DIR: "1",
    ...extra,
  };
}

export function addSkill(app) {
  cpSync(join(root, "skills/throwbackui"), join(app, ".claude/skills/throwbackui"), { recursive: true });
}

const running = new Set();
const end = (child) => {
  try {
    process.kill(-child.pid, "SIGKILL");
  } catch {
    // It has already stopped.
  }
};
/** Stops every run that is still going. */
export const stopAll = () => running.forEach(end);

/**
 * Starts Claude Code in `app` and returns its events. `onStart` gets the first event, which lists
 * what is loaded. If it throws, the run is stopped.
 */
export function ask({ app, prompt, model, budget, minutes, env, onStart = () => {} }) {
  const args = Object.entries({
    "-p": prompt,
    "--model": model,
    "--setting-sources": "project",
    "--tools": tools.join(","),
    "--allowedTools": allowed.join(","),
    "--permission-mode": "acceptEdits",
    "--permission-prompts": "none",
    "--max-budget-usd": String(budget),
    "--output-format": "stream-json",
  }).flat();
  args.push("--strict-mcp-config", "--no-session-persistence", "--verbose");
  return new Promise((resolve) => {
    const child = spawn("claude", args, { cwd: app, env: environment(env), detached: true, stdio: ["ignore", "pipe", "pipe"] });
    running.add(child);
    const events = [];
    let rest = "";
    let errors = "";
    let stopped;
    const timer = setTimeout(() => {
      stopped = "time";
      end(child);
    }, minutes * 60_000);
    child.stderr.on("data", (data) => (errors += data));
    child.stdout.on("data", (data) => {
      const lines = (rest + data).split("\n");
      rest = lines.pop();
      for (const line of lines.filter(Boolean)) {
        const event = JSON.parse(line);
        events.push(event);
        if (event.type !== "system" || event.subtype !== "init") continue;
        try {
          onStart(event);
        } catch (error) {
          stopped = error.message;
          end(child);
        }
      }
    });
    const done = (error) => {
      clearTimeout(timer);
      running.delete(child);
      resolve({ events, stopped, errors: error ? String(error) : errors });
    };
    child.on("error", done);
    child.on("close", () => done());
  });
}

const own = join(homedir(), ".claude");
const list = (folder) => (existsSync(join(own, folder)) ? readdirSync(join(own, folder)) : []);

/**
 * Throws if anything of the developer's own is loaded: plugins, MCP servers, skills or memory.
 * Claude Code has skills built in, and more of them once it is signed in. Those are fine. Skills of
 * a plugin or an account have a colon in their name.
 */
export function checkStart(event, withSkill) {
  const mine = [...list("skills"), ...list("commands").map((name) => name.replace(/\.md$/, ""))];
  const extra = [
    ...event.mcp_servers.map(({ name }) => `MCP server ${name}`),
    ...event.plugins.filter(({ source }) => !source.endsWith("@builtin")).map(({ name }) => `plugin ${name}`),
    ...event.skills.filter((name) => name.includes(":") || (name !== "throwbackui" && mine.includes(name))).map((name) => `skill ${name}`),
    ...Object.values(event.memory_paths ?? {}).map((path) => `memory ${path}`),
  ];
  if (extra.length) throw new Error(`Your own setup is part of the run: ${extra.join(", ")}`);
  if (event.skills.includes("throwbackui") !== withSkill) {
    throw new Error(withSkill ? "The skill is not loaded" : "The skill is loaded in a run without it");
  }
}

/**
 * Sends one request to a server on this computer instead of the API, and checks what is in it.
 * It costs nothing.
 */
export async function checkSetup({ app, withSkill, model }) {
  const bodies = [];
  const server = createServer((request, response) => {
    let body = "";
    request.on("data", (data) => (body += data));
    request.on("end", () => {
      if (body) bodies.push(body);
      response.writeHead(400, { "content-type": "application/json" });
      response.end('{"type":"error","error":{"type":"invalid_request_error","message":"Only a check"}}');
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    // The key is made up, so that the real sign-in is not used.
    const env = { ANTHROPIC_BASE_URL: `http://127.0.0.1:${server.address().port}`, ANTHROPIC_API_KEY: "not-a-key", CLAUDE_CODE_OAUTH_TOKEN: "" };
    const { events, errors } = await ask({ app, prompt: "Hello", model, budget: 0.01, minutes: 1, env });
    const start = events.find(({ subtype }) => subtype === "init");
    const sent = bodies.find((body) => body.includes('"messages"'));
    if (!start || !sent) throw new Error(`Claude Code didn't start. ${errors}`);

    checkStart(start, withSkill);

    const has = (part) => sent.includes(JSON.stringify(part).slice(1, -1));
    const instructions = ["CLAUDE.md", ...list("rules").map((name) => `rules/${name}`)]
      .map((name) => join(own, name))
      .filter((file) => file.endsWith(".md") && existsSync(file))
      .filter((file) => readFileSync(file, "utf8").split("\n").some((line) => line.trim().length > 20 && has(line.trim())));
    const git = ["user.name", "user.email"].filter((name) => {
      try {
        return has(execFileSync("git", ["config", "--global", name], { encoding: "utf8" }).trim() || "\0");
      } catch {
        return false;
      }
    });
    const found = [...instructions, ...git.map((name) => `git ${name}`), ...(has("MEMORY.md") ? ["auto memory"] : [])];
    if (found.length) throw new Error(`Your own setup is part of the request: ${found.join(", ")}`);
  } finally {
    server.close();
  }
}

/** The docs pages and the component source that a tool call reads. */
export function readPaths(input) {
  const text = Object.values(input).filter((value) => typeof value === "string").join(" ");
  const names = (pattern) => Array.from(text.matchAll(pattern), ([, name]) => name);
  // A shell command often goes to the folder first: `cd src/components/ui; cat button.tsx card.tsx`.
  const goesThere = /cd \S*(?:@throwbackui\/react|components\/ui)/.test(text);
  return {
    docs: names(/(?<![\w-])((?:components|handbook|agents)\/[\w-]+|design-principles|quick-start|frameworks)\.md/g),
    source: names(
      goesThere
        ? /(?<![\w./-])(?:dist\/)?([a-z][\w-]*)\.(?:d\.ts|tsx|js)\b/g
        : /(?:@throwbackui\/react\/dist|components\/ui)\/([\w-]+)\.(?:d\.ts|tsx|js)\b/g,
    ),
  };
}

/** What the agent did, from its events. */
export function readEvents(events) {
  const result = events.findLast(({ type }) => type === "result");
  const refused = result?.permission_denials ?? [];
  const calls = events
    .filter(({ type }) => type === "assistant")
    .flatMap(({ message }) => message.content.filter(({ type }) => type === "tool_use"))
    .filter(({ id }) => !refused.some((one) => one.tool_use_id === id));
  const inputs = calls.map(({ input }) => JSON.stringify(input));
  // Writing a file is not reading what it mentions.
  const paths = calls.filter(({ name }) => !/^(?:Write|Edit|Skill)$/.test(name)).map(({ input }) => readPaths(input));
  const pages = paths.flatMap(({ docs }) => docs);
  const source = paths.flatMap((one) => one.source);
  const usedSkill = calls.some(({ name, input }) => name === "Skill" && input.skill === "throwbackui");
  return {
    readSkill: usedSkill || inputs.some((input) => input.includes(".claude/skills/throwbackui")),
    readComponentList: inputs.some((input) => input.includes("references/components.md")),
    docs: [...new Set(pages)],
    source: [...new Set(source)],
    refused: refused.map(({ tool_name: name, tool_input: input }) => `${name} ${input.command ?? input.url ?? input.file_path ?? ""}`.trim()),
    cost: result?.total_cost_usd,
    turns: result?.num_turns,
    seconds: result ? Math.round(result.duration_ms / 1000) : undefined,
    ended: result?.subtype,
    apiError: result?.is_error && result.subtype === "success" ? result.result : undefined,
    answer: result?.result,
  };
}
