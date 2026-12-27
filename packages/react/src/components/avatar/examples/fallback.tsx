import { Avatar, AvatarFallback, AvatarImage } from "@throwbackui/react/avatar";
import { UserRoundIcon } from "lucide-react";

// What you get for someone who never added a picture.
const person: { name: string; picture?: string } = { name: "Tomas Nowak" };

export default function AvatarFallbacks() {
  return (
    <div className="flex items-center gap-4">
      <Avatar role="img" aria-label={person.name}>
        <AvatarImage src={person.picture} alt="" />
        <AvatarFallback>TN</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>
          <UserRoundIcon aria-label="Someone without an account" />
        </AvatarFallback>
      </Avatar>
    </div>
  );
}
