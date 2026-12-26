// Adds up the runs, for the terminal and for report.json.

const percent = (part, whole) => (whole ? `${Math.round((100 * part) / whole)}%` : "–");
const sum = (runs, key) => runs.reduce((total, { agent }) => total + (agent[key] ?? 0), 0);

function group(runs) {
  const graded = runs.filter(({ broken }) => !broken);
  const passed = graded.filter(({ grade }) => grade.pass).length;
  const failed = (check) => graded.filter(({ grade }) => grade.failures.some((one) => one.check === check)).length;
  return {
    runs: graded.length,
    passed,
    rate: graded.length ? passed / graded.length : null,
    failedTypes: failed("types"),
    failedComponents: failed("components"),
    failedColors: failed("colors"),
    readSkill: graded.filter(({ agent }) => agent.readSkill).length,
    readDocs: graded.filter(({ agent }) => agent.docs.length).length,
    cost: sum(graded, "cost"),
    averageCost: graded.length ? sum(graded, "cost") / graded.length : null,
    averageSeconds: graded.length ? sum(graded, "seconds") / graded.length : null,
    averageTurns: graded.length ? sum(graded, "turns") / graded.length : null,
  };
}

export function summarize({ runs, model, version, started }) {
  return {
    started,
    model,
    claudeCode: version,
    with: group(runs.filter(({ skill }) => skill)),
    without: group(runs.filter(({ skill }) => !skill)),
    broken: runs.filter(({ broken }) => broken).map(({ id, broken }) => ({ id, reason: broken })),
    cost: sum(runs, "cost"),
    costUnknown: runs.filter(({ agent }) => agent.cost === undefined).length,
    runs,
  };
}

const shorten = (text) => (text.length > 100 ? `${text.slice(0, 100)}…` : text).replace(/\s+/g, " ");
const where = ({ path, line }) => (path ? `${path}${line ? `:${line}` : ""}  ` : "");

/** One run, as a few lines of text. */
export function describe({ id, broken, grade, agent, page }) {
  if (broken) return `BROKEN  ${id}\n          ${broken}`;
  const { signals } = grade;
  const notes = [
    !page.builds && "doesn't build",
    page.builds && !page.renders && "renders nothing",
    page.consoleErrors?.length && `${page.consoleErrors.length} console errors`,
    page.mainButtons?.length > 1 && `${page.mainButtons.length} main buttons in view: ${page.mainButtons.join(", ")}`,
    page.scrollsSidewaysOnPhone && "scrolls sideways on a phone",
    signals.inventedProps.length && `invented props: ${signals.inventedProps.join(", ")}`,
    signals.unknownTokens.length && `tokens that don't exist: ${signals.unknownTokens.join(", ")}`,
    signals.shadcnColors.length && `colors of shadcn's theme: ${signals.shadcnColors.join(", ")}`,
    signals.changedTokens.length && `changed tokens: ${signals.changedTokens.join(", ")}`,
    signals.changedOurSource.length && `changed the library's source: ${signals.changedOurSource.join(", ")}`,
    signals.silencedTypes && `${signals.silencedTypes} silenced type errors`,
    signals.svgColors && `${signals.svgColors} colors in SVG drawings`,
    agent.refused.length && `refused: ${agent.refused.map(shorten).join("; ")}`,
  ].filter(Boolean);
  const read = [agent.readSkill && "skill", agent.docs.length && `${agent.docs.length} docs pages`, agent.source.length && `${agent.source.length} source files`].filter(Boolean);
  return [
    `${grade.pass ? "pass" : "FAIL"}    ${id}  $${agent.cost?.toFixed(2) ?? "?"}, ${agent.seconds ?? "?"} s, ${agent.turns ?? "?"} turns, read ${read.join(", ") || "no docs"}`,
    ...grade.failures.map((one) => `          ${one.check}: ${where(one)}${one.message}`),
    ...notes.map((note) => `          note: ${note}`),
  ].join("\n");
}

export function print(summary) {
  for (const run of summary.runs) console.log(describe(run));
  console.log("");
  for (const [name, one] of [["With the skill", summary.with], ["Without it", summary.without]]) {
    if (!one.runs) continue;
    const average = `$${one.averageCost.toFixed(2)}, ${Math.round(one.averageSeconds)} s and ${Math.round(one.averageTurns)} turns per run`;
    console.log(`${name.padEnd(15)} ${one.passed} of ${one.runs} pass (${percent(one.passed, one.runs)}), ${average}`);
    console.log(`${"".padEnd(15)} failed on types: ${one.failedTypes}, components: ${one.failedComponents}, colors: ${one.failedColors}`);
    console.log(`${"".padEnd(15)} read the skill: ${one.readSkill}, read a docs page: ${one.readDocs}`);
  }
  if (summary.broken.length) console.log(`${summary.broken.length} broken runs are left out.`);
  const unknown = summary.costUnknown ? `, without ${summary.costUnknown} runs that were stopped before Claude Code said what they cost` : "";
  console.log(`Total cost: $${summary.cost.toFixed(2)}${unknown}`);
}
