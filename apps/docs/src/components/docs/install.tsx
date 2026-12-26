import release from "@/generated/release.json";
import { Code } from "./code";
import { InstallSwitch } from "./install-switch";

export function Install({ name }: { name: string }) {
  return (
    <div className="flex flex-col gap-3">
      <InstallSwitch />
      <div data-install-only="shadcn">
        <Code lang="bash" code={`npx shadcn@latest add parthgu/throwbackui/${name}`} />
      </div>
      <div data-install-only="npm">
        <Unreleased />
        <Code lang="bash" code="npm install @throwbackui/react @base-ui/react" />
      </div>
    </div>
  );
}

/** Goes away by itself with the first release. */
export function Unreleased() {
  return release.unreleased ? <p className="mb-3 text-sm text-tb-ink-muted">{release.unreleased}</p> : null;
}
