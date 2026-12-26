import { Avatar, AvatarFallback, AvatarImage } from "@throwbackui/react/avatar";

// Use the address of a real picture here. This one is a drawing, so the example needs no other file.
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#bcd4f5" d="M0 0h48v48H0z"/><path fill="#2f4a7d" d="M8 48c0-10 7-15 16-15s16 5 16 15z"/><path fill="#8a5a3c" d="M20 28h8v7a4 4 0 0 1-8 0z"/><circle cx="24" cy="21" r="9" fill="#a06a48"/><path fill="#2a1c18" d="M14 21c-1-9 4-13 10-13s11 4 10 13c-2-5-6-7-10-7s-8 2-10 7z"/></svg>',
)}`;

export default function AvatarBasic() {
  return (
    <Avatar>
      <AvatarImage src={picture} alt="Maya Rao" />
      <AvatarFallback>MR</AvatarFallback>
    </Avatar>
  );
}
