import { Switch } from "@throwbackui/react/switch";

export default function SwitchDisabled() {
  return (
    <div className="flex flex-col gap-5">
      <label className="flex items-center gap-3 text-tb-ink-muted">
        <Switch disabled />
        Use mobile data
      </label>
      <label className="flex items-center gap-3 text-tb-ink-muted">
        <Switch disabled defaultChecked />
        Security updates, always on
      </label>
    </div>
  );
}
