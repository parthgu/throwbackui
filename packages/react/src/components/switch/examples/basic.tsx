import { Switch } from "@throwbackui/react/switch";

export default function SwitchBasic() {
  return (
    <label className="flex items-center gap-3">
      <Switch defaultChecked />
      Email notifications
    </label>
  );
}
