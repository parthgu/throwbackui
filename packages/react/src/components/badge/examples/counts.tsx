import { Badge } from "@throwbackui/react/badge";

const folders = [
  { name: "Inbox", count: 12, unread: true },
  { name: "Drafts", count: 3 },
  { name: "Archive", count: 1048 },
];

export default function BadgeCounts() {
  return (
    <ul className="w-full max-w-60">
      {folders.map(({ name, count, unread }) => (
        <li key={name} className="flex min-h-10 items-center justify-between gap-4">
          {name}
          <Badge variant={unread ? "default" : "secondary"} className="tabular-nums">
            {count.toLocaleString("en-US")}
            {unread ? <span className="sr-only">unread</span> : null}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
