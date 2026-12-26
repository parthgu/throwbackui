"use client";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "@throwbackui/react/hover-card";

export default function HoverCardInText() {
  return (
    <p className="max-w-prose leading-relaxed">
      Set the oven to 220 °C and let the dough rest for an hour. We use the same{" "}
      <HoverCard>
        <HoverCardTrigger href="#starter" className="underline underline-offset-4">
          sourdough starter
        </HoverCardTrigger>
        <HoverCardContent side="top">
          <p className="font-medium">Sourdough starter</p>
          <p className="mt-1 text-sm text-tb-ink-muted">
            Flour and water that ferment for five days. Takes ten minutes a day.
          </p>
        </HoverCardContent>
      </HoverCard>{" "}
      as in the rye bread, so make enough for both.
    </p>
  );
}
