// Gives a coding agent a fixed set of prompts, with and without the skill, and grades what it makes.
// README.md explains it. Run `pnpm build` first.
//
//   pnpm evals                              every prompt, once with and once without the skill
//   pnpm evals booking storage              only these prompts
//   pnpm evals --skill with --repeat 3      only with the skill, three times each
//   pnpm evals --grade evals/results/<run>  grades saved results again, without running an agent
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { loadComponents, read, root } from "../scripts/lib/components.mjs";
import { addSkill, ask, checkSetup, checkStart, readEvents, stopAll } from "./lib/agent.mjs";
import { copyApp, readFiles, setUpApp, writeFiles } from "./lib/apps.mjs";
import { grade, readTokens, readTypeErrors } from "./lib/grade.mjs";
import { look, openBrowser } from "./lib/look.mjs";
import { print, describe, summarize } from "./lib/report.mjs";
import { prompts } from "./prompts.mjs";

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    skill: { type: "string", default: "both" },
    repeat: { type: "string", default: "1" },
    model: { type: "string", default: "claude-opus-5-6" },
    concurrency: { type: "string", default: "3" },
    budget: { type: "string", default: "3" },
    minutes: { type: "string", default: "15" },
    grade: { type: "string" },
    keep: { type: "boolean", default: false },
  },
});

const components = (await loadComponents()).map(({ name }) => name);
const tokens = readTokens(read("packages/react/src/styles/tokens.css"));
const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const save = (file, value) => writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);

/** Grades the files that a run left in its results folder. `limit` says why it was cut short, if it was. */
function gradeFolder(folder, limit) {
  const { prompt } = json(join(folder, "run.json"));
  const result = grade({
    // The current expectations, so that a correction in prompts.mjs applies to old results as well.
    prompt: prompts.find(({ name }) => name === prompt),
    before: readFiles(join(folder, "before")),
    after: readFiles(join(folder, "after")),
    types: readTypeErrors(readFileSync(join(folder, "types.txt"), "utf8")),
    components,
    tokens,
  });
  if (!limit) return result;
  return { ...result, pass: false, failures: [{ check: "limit", message: limit }, ...result.failures] };
}

function finish(out, about, runs) {
  const summary = summarize({ ...about, runs });
  save(join(out, "report.json"), summary);
  console.log("");
  print(summary);
  console.log(`Files, screenshots and report.json are in ${out}`);
}

if (options.grade) {
  const out = resolve(root, options.grade);
  const { started, model, claudeCode: version, runs } = json(join(out, "report.json"));
  const again = runs.map((run) => {
    if (run.broken) return run;
    const folder = join(out, run.id);
    const events = readFileSync(join(folder, "events.jsonl"), "utf8").split("\n").map((line) => JSON.parse(line));
    return { ...run, agent: readEvents(events), grade: gradeFolder(folder, run.limit) };
  });
  finish(out, { started, model, version }, again);
  process.exit();
}

const unknown = positionals.filter((name) => !prompts.some((prompt) => prompt.name === name));
if (unknown.length) throw new Error(`No such prompt: ${unknown}. There are: ${prompts.map(({ name }) => name).join(", ")}`);
if (!["with", "without", "both"].includes(options.skill)) throw new Error("--skill is with, without or both.");
if (!existsSync(join(root, "packages/react/dist/docs"))) throw new Error("Run `pnpm build` first.");

const chosen = prompts.filter(({ name }) => !positionals.length || positionals.includes(name));
const skills = { with: [true], without: [false], both: [true, false] }[options.skill];
const queue = Array.from({ length: Number(options.repeat) }, (_, at) => at + 1).flatMap((time) =>
  chosen.flatMap((prompt) =>
    skills.map((skill) => ({ prompt, skill, id: `${prompt.name}-${skill ? "with" : "without"}-${time}` })),
  ),
);
console.log(`${queue.length} runs with ${options.model}. They stop at $${options.budget} each, so $${queue.length * Number(options.budget)} at most.`);

const started = new Date().toISOString();
const out = join(root, "evals/results", started.slice(0, 19).replaceAll(":", "-"));
// The names say nothing about evals, because the agent can see the path.
const temp = realpathSync(mkdtempSync(join(tmpdir(), "apps-")));
let browser;
const clean = async () => {
  stopAll();
  await browser?.close();
  if (options.keep) console.log(`The apps are in ${temp}`);
  else rmSync(temp, { recursive: true, force: true });
};
process.once("SIGINT", async () => {
  await clean();
  process.exit(130);
});

/** Type checks with the app's first settings, in case the agent made them less strict. */
function typeCheck(app, before) {
  writeFiles(app, { "tsconfig.json": before.get("tsconfig.json") });
  return new Promise((done) => {
    const command = join(app, "node_modules/.bin/tsc");
    execFile(command, ["--noEmit", "--pretty", "false"], { cwd: app, maxBuffer: 1e8 }, (error, stdout, stderr) =>
      done(error ? stdout || stderr || `error TS0: ${error.message}` : ""),
    );
  });
}

let version;
async function runOne({ prompt, skill, id }, templates) {
  const app = join(temp, String(queue.length), "app");
  await copyApp(templates[prompt.install], app);
  writeFiles(app, prompt.files ?? {});
  if (skill) addSkill(app);
  const before = readFiles(app);

  const { events, stopped, errors } = await ask({
    app,
    prompt: prompt.prompt,
    model: options.model,
    budget: Number(options.budget),
    minutes: Number(options.minutes),
    onStart: (event) => {
      version = event.claude_code_version;
      checkStart(event, skill);
    },
  });
  const agent = readEvents(events);
  const folder = join(out, id);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "events.jsonl"), events.map((event) => JSON.stringify(event)).join("\n"));
  save(join(folder, "run.json"), { id, prompt: prompt.name, skill, asked: prompt.prompt });

  const broken =
    agent.apiError ?? (stopped && stopped !== "time" ? stopped : undefined) ?? (!stopped && !agent.ended ? `Claude Code stopped early. ${errors}` : undefined);
  const about = { id, prompt: prompt.name, install: prompt.install, skill, broken, agent };
  // Every other run would have the same problem.
  if (stopped && stopped !== "time") queue.length = 0;
  if (broken) return about;

  writeFiles(join(folder, "before"), before);
  writeFiles(join(folder, "after"), readFiles(app));
  writeFileSync(join(folder, "types.txt"), await typeCheck(app, before));
  const page = await look({ app, browser, out: folder });
  const limit =
    stopped === "time" ? `Not done after ${options.minutes} minutes` : agent.ended === "success" ? undefined : `Stopped: ${agent.ended}`;
  return { ...about, limit, page, grade: gradeFolder(folder, limit) };
}

try {
  const installs = [...new Set(chosen.map(({ install }) => install))];
  const folders = await Promise.all(installs.map((install) => setUpApp(install, join(temp, "new"), components)));
  const templates = Object.fromEntries(installs.map((install, at) => [install, folders[at]]));

  // Free: the request goes to this computer. It fails if any of your own setup is in it.
  const check = join(temp, "check");
  await copyApp(folders[0], check);
  await checkSetup({ app: check, withSkill: false, model: options.model });
  addSkill(check);
  await checkSetup({ app: check, withSkill: true, model: options.model });
  console.log("The apps are ready, and nothing of your own Claude Code setup is in the requests.");

  browser = await openBrowser();
  mkdirSync(out, { recursive: true });
  const order = queue.map(({ id }) => id);
  const runs = [];
  await Promise.all(
    Array.from({ length: Number(options.concurrency) }, async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        const result = await runOne(next, templates);
        runs.push(result);
        console.log(describe(result));
      }
    }),
  );
  runs.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  finish(out, { started, model: options.model, version }, runs);
  if (runs.some(({ broken }) => broken)) process.exitCode = 1;
} finally {
  await clean();
}
