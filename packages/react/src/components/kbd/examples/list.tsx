import { Kbd, KbdGroup } from "@throwbackui/react/kbd";

const shortcuts = [
  { name: "New message", keys: ["C"] },
  { name: "Reply to everyone", keys: ["Shift", "R"] },
  { name: "Mark as read", keys: ["Ctrl", "Shift", "U"] },
  { name: "Next message", keys: ["Down"] },
];

export default function KbdList() {
  return (
    <dl className="w-full max-w-xs divide-y divide-tb-line">
      {shortcuts.map(({ name, keys }) => (
        <div key={name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
          <dt>{name}</dt>
          <dd>
            <KbdGroup>
              {keys.map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </KbdGroup>
          </dd>
        </div>
      ))}
    </dl>
  );
}
