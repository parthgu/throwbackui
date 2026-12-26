import { Avatar, AvatarFallback } from "@throwbackui/react/avatar";

export default function AvatarSizes() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm">
        <AvatarFallback>TN</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>TN</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>TN</AvatarFallback>
      </Avatar>
    </div>
  );
}
