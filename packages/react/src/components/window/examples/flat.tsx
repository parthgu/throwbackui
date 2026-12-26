import { Badge } from "@throwbackui/react/badge";
import {
  Window,
  WindowAction,
  WindowContent,
  WindowTitle,
  WindowTitleBar,
} from "@throwbackui/react/window";

const rows = [
  ["Region", "Frankfurt"],
  ["Size", "4 GB"],
  ["Backups", "Every night"],
];

export default function WindowFlat() {
  return (
    <Window variant="flat" className="w-full max-w-sm">
      <WindowTitleBar>
        <WindowTitle>
          <h2>Database</h2>
        </WindowTitle>
        <WindowAction>
          <Badge variant="secondary">Running</Badge>
        </WindowAction>
      </WindowTitleBar>
      <WindowContent className="py-3">
        <dl className="divide-y divide-tb-line">
          {rows.map(([name, value]) => (
            <div key={name} className="flex flex-wrap justify-between gap-x-4 py-2.5">
              <dt className="text-tb-ink-muted">{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </WindowContent>
    </Window>
  );
}
