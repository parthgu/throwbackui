import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@throwbackui/react/avatar";

const draw = (shapes: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${shapes}</svg>`)}`;

const people = [
  {
    name: "Maya Rao",
    initials: "MR",
    picture: draw(
      '<path fill="#bcd4f5" d="M0 0h48v48H0z"/><path fill="#2f4a7d" d="M8 48c0-10 7-15 16-15s16 5 16 15z"/><path fill="#8a5a3c" d="M20 28h8v7a4 4 0 0 1-8 0z"/><circle cx="24" cy="21" r="9" fill="#a06a48"/><path fill="#2a1c18" d="M14 21c-1-9 4-13 10-13s11 4 10 13c-2-5-6-7-10-7s-8 2-10 7z"/>',
    ),
  },
  { name: "Tomas Nowak", initials: "TN" },
  {
    name: "Ines Lindqvist",
    initials: "IL",
    picture: draw(
      '<path fill="#eef1f6" d="M0 0h48v48H0z"/><path fill="#c4cddb" d="M8 48c0-10 7-15 16-15s16 5 16 15z"/><path fill="#dba98a" d="M20 28h8v7a4 4 0 0 1-8 0z"/><path fill="#7a4a2b" d="M13 34V20c0-8 5-12 11-12s11 4 11 12v14z"/><circle cx="24" cy="22" r="8.5" fill="#eabf9f"/><path fill="#7a4a2b" d="M15 20c3 0 8-1 10-5 2 3 5 5 8 5-1-6-4-9-9-9s-8 3-9 9z"/>',
    ),
  },
];

export default function AvatarGroupExample() {
  return (
    <AvatarGroup role="group" aria-label="People on this project">
      {people.map(({ name, initials, picture }) => (
        <Avatar key={name} role="img" aria-label={name}>
          {picture ? <AvatarImage src={picture} alt="" /> : null}
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>
        +4<span className="sr-only"> more</span>
      </AvatarGroupCount>
    </AvatarGroup>
  );
}
