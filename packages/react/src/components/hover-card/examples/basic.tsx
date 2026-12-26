"use client";

import { Avatar, AvatarFallback } from "@throwbackui/react/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@throwbackui/react/hover-card";

export default function HoverCardBasic() {
  return (
    <p>
      Last edited by{" "}
      <HoverCard>
        <HoverCardTrigger href="#ines" className="font-medium underline underline-offset-4">
          Ines Lindqvist
        </HoverCardTrigger>
        <HoverCardContent className="flex gap-3">
          <Avatar>
            <AvatarFallback aria-hidden="true">IL</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-medium">Ines Lindqvist</p>
            <p className="text-sm text-tb-ink-muted">Designer in Malmö, on the Garden team since 2021.</p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </p>
  );
}
