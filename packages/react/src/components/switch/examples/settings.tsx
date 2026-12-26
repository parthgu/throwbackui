import { Switch } from "@throwbackui/react/switch";

const settings = [
  { id: "comments", title: "Comments", text: "When someone replies to you.", on: true },
  { id: "mentions", title: "Mentions", text: "When someone writes your name.", on: true },
  { id: "report", title: "Weekly report", text: "Every Monday morning.", on: false },
];

export default function SwitchSettings() {
  return (
    <div className="w-full max-w-sm divide-y divide-tb-line rounded-(--tb-radius-tile) border border-tb-line bg-tb-surface px-5">
      {settings.map(({ id, title, text, on }) => (
        <div key={id} className="flex items-center justify-between gap-4 py-4">
          <div className="min-w-0">
            <label htmlFor={id} className="font-medium">
              {title}
            </label>
            <p id={`${id}-text`} className="text-sm text-tb-ink-muted">
              {text}
            </p>
          </div>
          <Switch id={id} aria-describedby={`${id}-text`} defaultChecked={on} />
        </div>
      ))}
    </div>
  );
}
