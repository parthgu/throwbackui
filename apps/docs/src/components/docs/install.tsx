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
        <Code lang="bash" code="npm install @throwbackui/react @base-ui/react" />
      </div>
    </div>
  );
}
