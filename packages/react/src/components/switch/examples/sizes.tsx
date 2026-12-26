import { Switch } from "@throwbackui/react/switch";

export default function SwitchSizes() {
  return (
    <div className="flex flex-col gap-5">
      <label className="flex items-center gap-3">
        <Switch defaultChecked />
        Show the grid
      </label>
      <label className="flex items-center gap-2.5 text-sm">
        <Switch size="sm" defaultChecked />
        Snap to the grid
      </label>
    </div>
  );
}
