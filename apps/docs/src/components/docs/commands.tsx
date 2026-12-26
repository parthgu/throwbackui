import { manager } from "./choices";
import { Code } from "./code";
import { ManagerSwitch } from "./manager-switch";
import { commandsFor } from "./package-manager";

/** Commands written for npm, with a switch to the other package managers. */
export function Commands({ code }: { code: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-tb-line bg-tb-surface">
      <div className="border-b border-tb-line p-[5px]">
        <ManagerSwitch />
      </div>
      {/* All four are in the page. The choice decides which one shows, in globals.css. */}
      {manager.options.map((name) => (
        <div key={name} data-manager-only={name}>
          <Code bare lang="bash" code={commandsFor(code, name)} />
        </div>
      ))}
    </div>
  );
}
