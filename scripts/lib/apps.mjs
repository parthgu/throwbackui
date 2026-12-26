// Sets up a new Vite app with the library in it, from npm or through shadcn. The parity check and
// the evals both start from one.
import { execFile } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { promisify } from "node:util";
import { root } from "./components.mjs";

const execute = promisify(execFile);

export async function run(command, args, cwd, env) {
  try {
    return (await execute(command, args, { cwd, env: { ...process.env, ...env }, maxBuffer: 1e8 })).stdout;
  } catch (error) {
    throw new Error(`${command} ${args.join(" ")}\n${error.stdout}\n${error.stderr}`);
  }
}

/** Serves a folder on this computer, on any free port. Call `close` when you are done. */
export function serve(folder) {
  const types = { html: "text/html", js: "text/javascript", css: "text/css", json: "application/json", svg: "image/svg+xml" };
  const server = createServer((request, response) => {
    const path = new URL(request.url, "http://localhost").pathname;
    const file = join(folder, path === "/" ? "index.html" : path);
    if (!existsSync(file)) return response.writeHead(404).end();
    response.writeHead(200, { "content-type": types[file.split(".").pop()] ?? "application/octet-stream" });
    response.end(readFileSync(file));
  });
  return new Promise((resolve) =>
    server.listen(0, "127.0.0.1", () =>
      resolve({ address: `http://127.0.0.1:${server.address().port}`, close: () => server.close() }),
    ),
  );
}

export async function newApp(folder) {
  cpSync(join(root, "scripts/parity/app"), folder, { recursive: true });
  await run("npm", ["install", "--no-audit", "--no-fund"], folder);
}

/** Installs the package as npm would get it. `temp` is where the packed file goes. */
export async function addFromNpm(folder, temp) {
  await run("pnpm", ["pack", "--pack-destination", temp], join(root, "packages/react"));
  const tarball = readdirSync(temp).find((file) => file.endsWith(".tgz"));
  await run("npm", ["install", "--no-audit", "--no-fund", join(temp, tarball)], folder);
  writeFileSync(join(folder, "src/index.css"), '@import "tailwindcss";\n@import "@throwbackui/react/styles.css";\n');
}

/** Runs shadcn's init and adds these components from a registry built from this checkout. */
export async function addFromShadcn(folder, temp, names) {
  const files = join(temp, "registry");
  mkdirSync(files);
  const { address, close } = await serve(files);
  try {
    await run("node", ["scripts/registry.mjs", "--build"], root, { REGISTRY_URL: address, REGISTRY_OUT: files });
    const shadcn = (...args) => run("pnpm", ["exec", "shadcn", ...args, "--yes", "--cwd", folder], root);
    await shadcn("init", "--defaults");
    await shadcn("add", "--overwrite", ...Array.from(names, (name) => `${address}/${name}.json`));
  } finally {
    close();
  }
}
