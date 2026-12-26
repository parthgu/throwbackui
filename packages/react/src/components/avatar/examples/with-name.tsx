import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@throwbackui/react/avatar";

const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#eef1f6" d="M0 0h48v48H0z"/><path fill="#c4cddb" d="M8 48c0-10 7-15 16-15s16 5 16 15z"/><path fill="#dba98a" d="M20 28h8v7a4 4 0 0 1-8 0z"/><path fill="#7a4a2b" d="M13 34V20c0-8 5-12 11-12s11 4 11 12v14z"/><circle cx="24" cy="22" r="8.5" fill="#eabf9f"/><path fill="#7a4a2b" d="M15 20c3 0 8-1 10-5 2 3 5 5 8 5-1-6-4-9-9-9s-8 3-9 9z"/></svg>',
)}`;

export default function AvatarWithName() {
  return (
    <ul className="flex flex-col gap-4">
      <li className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src={picture} alt="" />
          <AvatarFallback aria-hidden="true">IL</AvatarFallback>
          <AvatarBadge />
        </Avatar>
        <div className="leading-snug">
          <p className="font-medium">Ines Lindqvist</p>
          <p className="text-sm text-tb-ink-muted">Online</p>
        </div>
      </li>
      <li className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback aria-hidden="true">TN</AvatarFallback>
        </Avatar>
        <div className="leading-snug">
          <p className="font-medium">Tomas Nowak</p>
          <p className="text-sm text-tb-ink-muted">Last seen on Monday</p>
        </div>
      </li>
    </ul>
  );
}
